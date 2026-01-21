# 🏗️ Project Architecture & File Guide

## 📁 Complete Project Structure

```
ExpensessWeb/
│
├── 📄 Configuration Files
│   ├── package.json                 # Dependencies & npm scripts
│   ├── tsconfig.json                # TypeScript main config
│   ├── tsconfig.node.json           # TypeScript Node config
│   ├── vite.config.ts               # Vite bundler config
│   ├── tailwind.config.js           # Tailwind CSS config
│   ├── postcss.config.js            # PostCSS config
│   ├── index.html                   # HTML entry point
│   └── .gitignore                   # Git ignore rules
│
├── 📚 Documentation
│   ├── README.md                    # Project overview
│   ├── SETUP_GUIDE.md               # Complete setup guide
│   ├── QUICKSTART.md                # Quick start instructions
│   ├── FIREBASE_CONFIG.md           # Firebase configuration
│   ├── IMPLEMENTATION_SUMMARY.md    # What was implemented
│   └── PROJECT_ARCHITECTURE.md      # This file
│
├── 📦 Dependencies (node_modules/)
│   └── [All npm packages installed]
│
└── 📂 src/ (Source Code)
    │
    ├── 🎨 Styling
    │   └── index.css                # Global styles & Tailwind
    │
    ├── ⚙️ Configuration
    │   └── config/
    │       └── firebase.ts          # Firebase setup & credentials
    │
    ├── 🔐 Authentication
    │   └── contexts/
    │       └── AuthContext.tsx      # Auth provider & hook
    │
    ├── 📄 Pages (Components)
    │   └── pages/
    │       ├── LoginPage.tsx        # Login form
    │       ├── SignupPage.tsx       # Signup form
    │       ├── DashboardPage.tsx    # Main dashboard
    │       ├── IncomesPage.tsx      # Income management
    │       └── ExpensesPage.tsx     # Expense management
    │
    ├── 🔧 Services
    │   └── services/
    │       └── firebaseService.ts   # Firestore operations
    │
    ├── 📋 Types
    │   └── types/
    │       └── index.ts             # TypeScript interfaces
    │
    ├── 🎯 Main App
    │   ├── App.tsx                  # App component & routing
    │   └── main.tsx                 # React DOM render
    │
    └── 🌍 Build Output
        └── dist/                    # (Generated on build)
```

---

## 🔀 Application Flow

### 1. Entry Point
```
index.html
    ↓
main.tsx (ReactDOM.createRoot)
    ↓
App.tsx (Main component)
```

### 2. Authentication Flow
```
AuthProvider (src/contexts/AuthContext.tsx)
    ├── signup() → Firebase Auth
    ├── login() → Firebase Auth
    ├── logout() → Clear session
    └── currentUser → User object
```

### 3. User Journey
```
┌─────────────────────────────────────┐
│   Landing (Auto-redirect to /login) │
└──────────────┬──────────────────────┘
               │
         ┌─────┴─────┐
         │           │
    [New User]   [Existing User]
         │           │
      ↓ Sign up   ↓ Login
    SignupPage   LoginPage
         │           │
         └─────┬─────┘
               ↓
        ✅ Authenticated
               ↓
        ┌──────────────────┐
        │    Dashboard     │
        │ (Main Hub)       │
        └──────────────────┘
               │
         ┌─────┼─────┐
         │     │     │
      Incomes Expenses Settings
```

### 4. Data Flow
```
User Action (Form Submit)
    ↓
Page Component (React State)
    ↓
firebaseService (Business Logic)
    ↓
Firebase Firestore (Database)
    ↓
Real-time Update
    ↓
Component Re-render
```

---

## 📊 Component Hierarchy

```
App (src/App.tsx)
├── Router (React Router)
│   ├── LoginPage
│   ├── SignupPage
│   └── Protected Routes (requires auth)
│       ├── DashboardPage
│       ├── IncomesPage
│       └── ExpensesPage
│
└── AuthProvider (Context)
    └── useAuth() hook available
```

---

## 🗄️ Database Relations

### Firestore Structure
```
Firestore
└── users/ (Collection)
    └── {userId}/ (Document)
        ├── Basic User Data
        │   ├── id
        │   ├── email
        │   ├── name
        │   ├── profileImage
        │   ├── createdAt
        │   └── updatedAt
        │
        ├── incomes/ (Subcollection)
        │   ├── {incomeId1}/ (Document)
        │   │   ├── name
        │   │   ├── amount
        │   │   ├── frequency
        │   │   ├── isPrimary
        │   │   ├── createdAt
        │   │   └── updatedAt
        │   │
        │   └── {incomeId2}/
        │       └── ...
        │
        └── expenses/ (Subcollection)
            ├── {expenseId1}/ (Document)
            │   ├── name
            │   ├── amount
            │   ├── category
            │   ├── date
            │   ├── recurring
            │   ├── createdAt
            │   └── updatedAt
            │
            └── {expenseId2}/
                └── ...
```

---

## 🔗 File Dependencies

### App.tsx depends on:
```
App.tsx
├── React Router
├── AuthContext (useAuth hook)
├── LoginPage
├── SignupPage
├── DashboardPage
├── IncomesPage
└── ExpensesPage
```

### Pages depend on:
```
DashboardPage.tsx
├── AuthContext (useAuth)
├── React Router (useNavigate)
├── firebaseService
│   ├── getUserExpenses
│   └── getUserIncomes
└── Types (Expense, Income)

IncomesPage.tsx
├── AuthContext (useAuth)
├── React Router (useNavigate)
├── firebaseService
│   ├── getUserIncomes
│   ├── addIncome
│   ├── updateIncome
│   └── deleteIncome
└── Types (Income)

ExpensesPage.tsx
├── AuthContext (useAuth)
├── React Router (useNavigate)
├── firebaseService
│   ├── getUserExpenses
│   ├── addExpense
│   ├── updateExpense
│   └── deleteExpense
└── Types (Expense)
```

### Services depend on:
```
firebaseService.ts
├── Firebase SDK
│   ├── Firestore
│   └── Timestamps
└── Types (User, Income, Expense)

firebase.ts
├── Firebase SDK
│   ├── initializeApp
│   ├── getAuth
│   └── getFirestore
└── Exports (auth, db)
```

### AuthContext depends on:
```
AuthContext.tsx
├── Firebase SDK (auth functions)
├── React (hooks, context)
└── firebase.ts (auth instance)
```

---

## 🎯 Key Functions & Their Locations

| Function | File | Purpose |
|----------|------|---------|
| `useAuth()` | AuthContext.tsx | Get auth context in components |
| `signup()` | AuthContext.tsx | Register new user |
| `login()` | AuthContext.tsx | Log in user |
| `logout()` | AuthContext.tsx | Sign out user |
| `getUserExpenses()` | firebaseService.ts | Fetch expenses from DB |
| `addExpense()` | firebaseService.ts | Create new expense |
| `updateExpense()` | firebaseService.ts | Modify expense |
| `deleteExpense()` | firebaseService.ts | Remove expense |
| `getUserIncomes()` | firebaseService.ts | Fetch incomes from DB |
| `addIncome()` | firebaseService.ts | Create new income |
| `updateIncome()` | firebaseService.ts | Modify income |
| `deleteIncome()` | firebaseService.ts | Remove income |

---

## 🔄 State Management Strategy

### Global State (AuthContext)
- currentUser (User or null)
- loading (boolean)
- Provides auth functions

### Local State (Component Level)
- Form inputs
- List data (incomes, expenses)
- UI states (loading, showing forms)

### Server State (Firebase)
- All user data stored in Firestore
- Real-time updates possible

---

## 🎨 UI Component Layout

### DashboardPage Layout
```
┌─────────────────────────────────────┐
│        Header with Navigation       │
├─────────────────────────────────────┤
│  Stats Cards (3 columns)            │
│  ├── Total Income                   │
│  ├── Total Expenses                 │
│  └── Balance                         │
├─────────────────────────────────────┤
│  Content Grid (2 columns)           │
│  ├── Incomes Section                │
│  │   └── Income List                │
│  └── Expenses Section               │
│      └── Expense List               │
└─────────────────────────────────────┘
```

### IncomesPage Layout
```
┌─────────────────────────────────────┐
│        Header with Navigation       │
├─────────────────────────────────────┤
│  Total Monthly Income Card          │
├─────────────────────────────────────┤
│  [Add Income Button]                │
├─────────────────────────────────────┤
│  Form (if adding/editing)           │
├─────────────────────────────────────┤
│  Income Cards Grid (3 columns)      │
│  ├── Income Card 1                  │
│  ├── Income Card 2                  │
│  └── Income Card 3                  │
└─────────────────────────────────────┘
```

### ExpensesPage Layout
```
┌─────────────────────────────────────┐
│        Header with Navigation       │
├─────────────────────────────────────┤
│  [Add Expense Button]               │
├─────────────────────────────────────┤
│  Form (if adding/editing)           │
├─────────────────────────────────────┤
│  Expenses Table                     │
│  ├── Name | Amount | Category | ... │
│  ├── Row 1                          │
│  ├── Row 2                          │
│  └── Row 3                          │
└─────────────────────────────────────┘
```

---

## 🚀 Build Pipeline

### Development
```
npm run dev
    ↓
Vite Dev Server (Port 3000)
    ↓
Hot Module Replacement (HMR)
    ↓
Browser Auto-refresh
```

### Production
```
npm run build
    ↓
Vite Compilation
    ├── TypeScript → JavaScript
    ├── JSX → React Code
    ├── Tailwind → CSS
    └── Bundle & Minify
    ↓
dist/ Folder (Ready to deploy)
```

---

## 📝 Type Definitions (TypeScript)

### User Type
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  profileImage: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Income Type
```typescript
interface Income {
  id?: string;
  name: string;
  amount: number;
  frequency: 'monthly' | 'yearly' | 'one-time';
  isPrimary: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Expense Type
```typescript
interface Expense {
  id?: string;
  name: string;
  amount: number;
  category: string;
  date: Date;
  recurring: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 🔒 Security Flow

```
User Input
    ↓
Form Validation (Client-side)
    ↓
Authentication Check (AuthContext)
    ↓
Firebase Auth Verification
    ↓
Firestore Security Rules Check
    ↓
Database Update
    ↓
Real-time Update to Client
```

---

## 📱 Responsive Design Strategy

Using Tailwind CSS responsive utilities:
```
Mobile-first approach:
Base styles (mobile)
    ↓
md: (768px+) - Tablet
    ↓
lg: (1024px+) - Desktop
    ↓
xl: (1280px+) - Large Desktop
```

Example:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  // 1 column on mobile
  // 2 columns on tablet
  // 3 columns on desktop
</div>
```

---

**This architecture ensures scalability, maintainability, and clear separation of concerns!** ✨
