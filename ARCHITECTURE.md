# Firebase Realtime Database Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    Expense Tracking App                         │
│                   (React + TypeScript)                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Pages:                          Authentication:               │
│  • LoginPage                      • Firebase Auth              │
│  • SignupPage                     • Email/Password             │
│  • DashboardPage                  • AuthContext Provider       │
│  • IncomesPage                                                 │
│  • ExpensesPage                   Services Layer:              │
│                                   • firebaseService.ts         │
│  Styling:                         • CRUD Operations           │
│  • Tailwind CSS                                                │
│  • Responsive Design                                           │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                         HTTP/REST
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│              Firebase Cloud Services                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Authentication Service:                                       │
│  • Email/Password Auth                                         │
│  • User ID Generation                                          │
│  • Session Management                                          │
│                                                                 │
│  Realtime Database:                                            │
│  • users/{userId}/                                             │
│    ├── user profile                                            │
│    ├── incomes/{incomeId}                                      │
│    └── expenses/{expenseId}                                    │
│                                                                 │
│  Security Rules: Path-based access control                    │
│  • Each user can only read/write own data                     │
│  • Validation rules for data structure                         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Architecture

### Signup Flow
```
User fills form
       ↓
SignupPage.tsx
       ↓
AuthContext.signup()
       ↓
createUserWithEmailAndPassword() [Firebase Auth]
       ↓
User created successfully
       ↓
createUserDocument() [firebaseService.ts]
       ↓
User record written to Realtime DB: users/{userId}
       ↓
AuthContext updates state
       ↓
App navigates to Dashboard
```

### Data Read/Write Flow
```
Component needs data
       ↓
Calls firebaseService function
(e.g., getUserExpenses)
       ↓
Function calls ref(db, path)
       ↓
Firebase SDK authenticates with auth.uid
       ↓
Security rules evaluated
       ↓
If authorized: Data returned from Realtime DB
If denied: Permission error
       ↓
Component updates with data
```

## Realtime Database Structure (Detailed)

```
users/
│
├── aBcDeF123456/                    (userId from Firebase Auth)
│   ├── id: "aBcDeF123456"
│   ├── email: "user@example.com"
│   ├── name: "user"
│   ├── profileImage: ""
│   ├── createdAt: "2024-01-15T10:30:00.000Z"
│   ├── updatedAt: "2024-01-15T10:30:00.000Z"
│   │
│   ├── incomes/
│   │   ├── 1705321800000/
│   │   │   ├── name: "Salary"
│   │   │   ├── amount: 5000
│   │   │   ├── frequency: "monthly"
│   │   │   ├── isPrimary: true
│   │   │   ├── createdAt: "2024-01-15T10:30:00.000Z"
│   │   │   └── updatedAt: "2024-01-15T10:30:00.000Z"
│   │   │
│   │   └── 1705322400000/
│   │       ├── name: "Freelance"
│   │       ├── amount: 500
│   │       ├── frequency: "one-time"
│   │       ├── isPrimary: false
│   │       ├── createdAt: "2024-01-15T11:00:00.000Z"
│   │       └── updatedAt: "2024-01-15T11:00:00.000Z"
│   │
│   └── expenses/
│       ├── 1705408200000/
│       │   ├── name: "Grocery Shopping"
│       │   ├── amount: 75.50
│       │   ├── category: "Food"
│       │   ├── date: "2024-01-15T14:00:00.000Z"
│       │   ├── recurring: false
│       │   ├── createdAt: "2024-01-15T14:10:00.000Z"
│       │   └── updatedAt: "2024-01-15T14:10:00.000Z"
│       │
│       └── 1705494600000/
│           ├── name: "Electricity Bill"
│           ├── amount: 120.00
│           ├── category: "Utilities"
│           ├── date: "2024-01-16T09:00:00.000Z"
│           ├── recurring: true
│           ├── createdAt: "2024-01-16T09:15:00.000Z"
│           └── updatedAt: "2024-01-16T09:15:00.000Z"
│
└── xYzAbC789012/                    (Another user)
    ├── id: "xYzAbC789012"
    ├── email: "another@example.com"
    └── ... (same structure)
```

## API Reference

### User Operations
```typescript
// Create user profile (called on signup)
createUserDocument(userId: string, email: string)
Location: users/{userId}

// Get user profile
getUserDocument(userId: string) → User | null
Location: users/{userId}
```

### Income Operations
```typescript
// Get all incomes for user
getUserIncomes(userId: string) → Income[]
Location: users/{userId}/incomes

// Add new income
addIncome(userId: string, income: Omit<Income, 'id'>) → string
Location: users/{userId}/incomes/{incomeId}
Returns: incomeId

// Update income
updateIncome(userId: string, incomeId: string, income: Partial<Income>)
Location: users/{userId}/incomes/{incomeId}

// Delete income
deleteIncome(userId: string, incomeId: string)
Location: users/{userId}/incomes/{incomeId}
```

### Expense Operations
```typescript
// Get all expenses for user
getUserExpenses(userId: string) → Expense[]
Location: users/{userId}/expenses

// Add new expense
addExpense(userId: string, expense: Omit<Expense, 'id'>) → string
Location: users/{userId}/expenses/{expenseId}
Returns: expenseId

// Update expense
updateExpense(userId: string, expenseId: string, expense: Partial<Expense>)
Location: users/{userId}/expenses/{expenseId}

// Delete expense
deleteExpense(userId: string, expenseId: string)
Location: users/{userId}/expenses/{expenseId}
```

## Security Rules Explanation

```json
{
  "rules": {
    "users": {
      "$userId": {
        // ✅ Users can only read their own data
        ".read": "$userId === auth.uid",
        
        // ✅ Users can only write to their own data
        ".write": "$userId === auth.uid",
        
        // ✅ Income records must have all required fields
        "incomes": {
          "$incomeId": {
            ".validate": "newData.hasChildren(['name', 'amount', 'frequency', 'isPrimary'])"
          }
        },
        
        // ✅ Expense records must have all required fields
        "expenses": {
          "$expenseId": {
            ".validate": "newData.hasChildren(['name', 'amount', 'category', 'date', 'recurring'])"
          }
        }
      }
    }
  }
}
```

**What gets blocked:**
- ❌ Users cannot read other users' data
- ❌ Users cannot write to other users' paths
- ❌ Incomplete income records (missing required fields)
- ❌ Incomplete expense records (missing required fields)

## Component-Service Integration

```
LoginPage.tsx
    ↓
useAuth() hook
    ↓
AuthContext.login()
    ↓
Firebase Auth

DashboardPage.tsx
    ↓
useEffect() → getUserExpenses, getUserIncomes
    ↓
firebaseService.ts
    ↓
Firebase Realtime DB
    ↓
Display aggregated data

IncomesPage.tsx
    ↓
Form submission → addIncome()
    ↓
firebaseService.ts → set(ref, data)
    ↓
Firebase Realtime DB updates
    ↓
Component fetches updated list
```

## Timestamp Format

All timestamps are stored as **ISO 8601 strings**:

```typescript
Format: "2024-01-15T10:30:00.000Z"

Parse in JavaScript:
const date = new Date("2024-01-15T10:30:00.000Z")

Create in JavaScript:
const iso = new Date().toISOString()
```

## Advantages of This Architecture

| Aspect | Benefit |
|--------|---------|
| **Security** | Each user isolated to own path; rules enforced at database level |
| **Simplicity** | Direct path access; no complex query language needed |
| **Performance** | O(1) lookups for user data; minimal network overhead |
| **Scalability** | User-based partitioning scales horizontally |
| **Cost** | Pay for data transfer, not operations; free tier generous |
| **Real-time** | Foundation for live updates (future feature) |

---

**Current Status:** Migration Complete ✅  
**Ready for:** Testing and Feature Development
