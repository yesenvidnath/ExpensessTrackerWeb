# Firebase Realtime Database Setup

## Migration Complete ✅

The expense tracking app has been successfully migrated from Cloud Firestore to Firebase Realtime Database. This provides:
- **Free tier** with generous limits
- **Simpler security rules** compared to Firestore
- **Easier real-time data binding** for future features

## Database Structure

```
users/
├── {userId}/
│   ├── id: string
│   ├── email: string
│   ├── name: string
│   ├── profileImage: string
│   ├── createdAt: ISO timestamp string
│   ├── updatedAt: ISO timestamp string
│   ├── incomes/
│   │   └── {incomeId}/
│   │       ├── name: string
│   │       ├── amount: number
│   │       ├── frequency: 'monthly' | 'yearly' | 'one-time'
│   │       ├── isPrimary: boolean
│   │       ├── createdAt: ISO timestamp string
│   │       ├── updatedAt: ISO timestamp string
│   └── expenses/
│       └── {expenseId}/
│           ├── name: string
│           ├── amount: number
│           ├── category: string
│           ├── date: ISO timestamp string
│           ├── recurring: boolean
│           ├── createdAt: ISO timestamp string
│           ├── updatedAt: ISO timestamp string
```

## Required Configuration

### ⚠️ IMPORTANT: Apply Security Rules

You **MUST** set up security rules in Firebase Console to prevent unauthorized access to user data.

**Steps:**
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select project: **expensesstrackapp**
3. Navigate to: **Realtime Database** → **Rules** tab
4. Replace the existing rules with the security rules below
5. Click **Publish**

### Security Rules

```json
{
  "rules": {
    "users": {
      "$userId": {
        ".read": "$userId === auth.uid",
        ".write": "$userId === auth.uid",
        "incomes": {
          "$incomeId": {
            ".validate": "newData.hasChildren(['name', 'amount', 'frequency', 'isPrimary'])"
          }
        },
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

**What these rules do:**
- Each user can only read their own data (`$userId === auth.uid`)
- Each user can only write to their own data (`$userId === auth.uid`)
- Income records must have: `name`, `amount`, `frequency`, `isPrimary`
- Expense records must have: `name`, `amount`, `category`, `date`, `recurring`

## Code Changes Made

### 1. Firebase Config (`src/config/firebase.ts`)
- Added `databaseURL` pointing to Realtime Database
- Changed import from `getFirestore` to `getDatabase`
- Export `db` as Realtime Database instance

### 2. Firebase Service (`src/services/firebaseService.ts`)
**Imports Changed:**
- Old: `collection`, `getDocs`, `doc`, `setDoc`, `updateDoc`, `deleteDoc`, `Timestamp`
- New: `ref`, `set`, `get`, `update`, `remove`

**Key API Changes:**
| Operation | Firestore | Realtime DB |
|-----------|-----------|------------|
| Reference | `doc(db, 'users', userId)` | `ref(db, 'users/userId')` |
| Write | `setDoc(docRef, data)` | `set(ref, data)` |
| Read | `getDocs(query)` | `get(ref)` |
| Update | `updateDoc(docRef, data)` | `update(ref, data)` |
| Delete | `deleteDoc(docRef)` | `remove(ref)` |
| Timestamp | `Timestamp.now()` | `new Date().toISOString()` |
| ID Generation | Auto-generated | `Date.now().toString()` |

**Functions Updated:**
- `createUserDocument()` - Creates user profile with ISO timestamps
- `getUserIncomes()` - Fetches all incomes for a user
- `addIncome()` - Adds new income with automatic timestamp
- `updateIncome()` - Updates income data
- `deleteIncome()` - Removes income record
- `getUserExpenses()` - Fetches all expenses for a user
- `addExpense()` - Adds new expense with automatic timestamp
- `updateExpense()` - Updates expense data
- `deleteExpense()` - Removes expense record

### 3. Authentication Context (`src/contexts/AuthContext.tsx`)
- Updated console logs to reference "Realtime Database" instead of "Firestore"
- No functional changes - signup flow remains the same

## Testing the Migration

### 1. Start the dev server (already running)
```bash
npm run dev
```
The app runs at `http://localhost:3002/` (or next available port)

### 2. Create a test account
- Go to the Signup page
- Enter test email: `test@example.com`
- Enter password: `Test123!`
- Click **Create Account**

### 3. Check browser console
You should see:
```
Creating Firebase auth user...
Firebase auth user created: [userId]
Creating Realtime Database user record...
Realtime Database user record created successfully
```

### 4. Verify in Firebase Console
1. Open [Firebase Console](https://console.firebase.google.com)
2. Go to: **expensesstrackapp** → **Realtime Database**
3. You should see your user data structure created under `users/[userId]/`

### 5. Test adding data
- Log in with your test account
- Add an income and expense
- Check that data appears in Firebase Console under `users/[userId]/incomes/` and `users/[userId]/expenses/`

## Troubleshooting

### "Permission denied" error when saving data
**Cause:** Security rules haven't been published  
**Solution:** Follow the "Apply Security Rules" section above

### Data not appearing in Firebase Console
**Cause:** Signup failed silently  
**Solution:** 
1. Open browser DevTools (F12)
2. Go to Console tab
3. Try signing up again
4. Look for error messages
5. Check that security rules are published

### Timestamp parsing errors
**Cause:** Data stored with different timestamp format  
**Solution:** Clear your account's data in Firebase Console and create a new test account

## Database URL Reference
- **Database URL:** `https://expensesstrackapp-default-rtdb.firebaseio.com`
- Used in: `src/config/firebase.ts`

## Next Steps

1. ✅ **Apply Security Rules** (Required - do this immediately!)
2. ✅ **Test signup and login flow**
3. ✅ **Add income and expense data**
4. ✅ **Verify data persists** in Firebase Console
5. **Deploy to production** when ready

## References

- [Firebase Realtime Database Documentation](https://firebase.google.com/docs/database)
- [Realtime Database Security Rules](https://firebase.google.com/docs/database/security)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
