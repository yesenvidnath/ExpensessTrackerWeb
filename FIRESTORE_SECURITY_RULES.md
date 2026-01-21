# Firebase Firestore Security Rules - IMPORTANT!

## ⚠️ Action Required

To allow your app to save data to Firestore, you need to add security rules to your Firebase project.

## Steps to Add Security Rules:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **expensesstrackapp**
3. Go to **Firestore Database**
4. Click on **Rules** tab
5. Replace all existing rules with the code below:

## Security Rules to Add:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow users to read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      // Allow users to manage their own incomes subcollection
      match /incomes/{document=**} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      // Allow users to manage their own expenses subcollection
      match /expenses/{document=**} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

## Security Features:

✅ **Authentication Check**: `request.auth != null` - User must be logged in
✅ **User Isolation**: `request.auth.uid == userId` - User can only access their own data
✅ **Subcollection Access**: Both incomes and expenses are protected under user ownership
✅ **Recursive Protection**: `{document=**}` ensures all nested documents are protected

6. Click **Publish**

---

## Why This Was Needed:

- By default, Firestore denies all read/write operations
- These rules allow users to only access their own data (users/{userId})
- Each user can manage their own incomes and expenses subcollections
- Security is maintained because `request.auth.uid` must match the userId

---

## After Adding Rules:

1. Go back to your app
2. Sign out (if logged in)
3. Create a new account
4. Add income and expenses
5. They should now save to Firestore! ✅

---

## Testing:

After setting up the rules:
1. Create a new user account
2. Add an income source
3. Go to Firebase Console → Firestore Database
4. You should see your user data and income records appearing in real-time

---

## Need Help?

If data still isn't saving:
1. Check browser console (F12) for error messages
2. Verify the security rules were published
3. Check that you're logged in
4. Try refreshing the page

---

**Complete this step to enable data saving!** 🚀
