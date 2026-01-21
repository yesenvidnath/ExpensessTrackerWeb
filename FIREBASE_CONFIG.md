# Firebase Configuration

This file contains the Firebase project configuration for the Expenses Web application.

## Current Configuration

```typescript
const firebaseConfig = {
  apiKey: "AIzaSyApc2RtKz3ibZgzfE4tQ99a4Sjc8PgKjG8",
  authDomain: "expensesstrackapp.firebaseapp.com",
  projectId: "expensesstrackapp",
  storageBucket: "expensesstrackapp.firebasestorage.app",
  messagingSenderId: "801972116080",
  appId: "1:801972116080:web:1d9dfaa54cec2275fcf2b5",
  measurementId: "G-LT4WXDPS1D"
};
```

**Project**: expensesstrackapp

## Firebase Setup Details

### Authentication
- ✅ Email/Password authentication enabled
- ✅ Sign up and Login functionality ready
- ✅ Session management configured

### Firestore Database
- ✅ Users collection created
- ✅ Incomes subcollection support
- ✅ Expenses subcollection support
- ✅ Timestamps and metadata fields

## Database Structure

```
users/
├── {userId}
│   ├── id: string
│   ├── email: string
│   ├── name: string
│   ├── profileImage: string
│   ├── createdAt: timestamp
│   ├── updatedAt: timestamp
│   ├── incomes/ (subcollection)
│   │   └── {incomeId}/
│   │       ├── name: string
│   │       ├── amount: number
│   │       ├── frequency: 'monthly'|'yearly'|'one-time'
│   │       ├── isPrimary: boolean
│   │       ├── createdAt: timestamp
│   │       └── updatedAt: timestamp
│   └── expenses/ (subcollection)
│       └── {expenseId}/
│           ├── name: string
│           ├── amount: number
│           ├── category: string
│           ├── date: timestamp
│           ├── recurring: boolean
│           ├── createdAt: timestamp
│           └── updatedAt: timestamp
```

## Environment Variables (For Production)

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=AIzaSyApc2RtKz3ibZgzfE4tQ99a4Sjc8PgKjG8
VITE_FIREBASE_AUTH_DOMAIN=expensesstrackapp.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=expensesstrackapp
VITE_FIREBASE_STORAGE_BUCKET=expensesstrackapp.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=801972116080
VITE_FIREBASE_APP_ID=1:801972116080:web:1d9dfaa54cec2275fcf2b5
VITE_FIREBASE_MEASUREMENT_ID=G-LT4WXDPS1D
```

Then update `src/config/firebase.ts` to use environment variables:

```typescript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};
```

## Firebase Console Access

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **expensesstrackapp**
3. View/manage:
   - Authentication settings
   - Firestore database
   - Storage
   - Analytics

## Security Rules (Firestore)

Recommended security rules to add in Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      
      // Subcollections
      match /incomes/{document=**} {
        allow read, write: if request.auth.uid == userId;
      }
      
      match /expenses/{document=**} {
        allow read, write: if request.auth.uid == userId;
      }
    }
  }
}
```

## Deployment Options

### Firebase Hosting (Recommended)
```bash
npm install -g firebase-tools
npm run build
firebase deploy
```

### Vercel
```bash
npm run build
# Push to GitHub and connect to Vercel
```

### Netlify
```bash
npm run build
# Deploy the dist/ folder
```

## Testing

To test with sample data:

1. Sign up with a test email
2. Add sample incomes:
   - Salary: $50,000 (monthly)
   - Freelance: $5,000 (monthly)

3. Add sample expenses:
   - Rent: $1,500 (monthly)
   - Groceries: $500 (monthly)
   - Utilities: $200 (monthly)

4. View dashboard to see totals and balance

## Support

- Firebase Status: https://status.firebase.google.com/
- Firebase Documentation: https://firebase.google.com/docs
- Issues: Check browser console (F12) for detailed errors
