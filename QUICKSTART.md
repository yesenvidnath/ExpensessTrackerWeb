# Quick Start Guide - Expenses Web App

## 🚀 Start the Application

The development environment has been set up. To run the app:

```bash
npm run dev
```

This will:
- Start the development server on `http://localhost:3000`
- Auto-open the app in your browser
- Enable hot-reload (changes auto-refresh)

## 📋 First Steps

1. **Create an Account**
   - Click "Sign up" on the login page
   - Enter email and password
   - You'll be redirected to the dashboard

2. **Add Your First Income**
   - Click the "Incomes" button in the header
   - Click "Add Income"
   - Enter your income details
   - Save the income

3. **Add Your First Expense**
   - Click the "Expenses" button in the header
   - Click "Add Expense"
   - Select a category and enter details
   - Save the expense

4. **View Dashboard**
   - Click "Dashboard" to see your financial summary
   - View total income, expenses, and balance
   - See recent transactions

## 🎯 Main Features

| Feature | Location | Action |
|---------|----------|--------|
| View Overview | Dashboard | Click Dashboard button |
| Manage Incomes | /incomes | Click Incomes button |
| Manage Expenses | /expenses | Click Expenses button |
| Login/Signup | / | Sign up or Login |
| Logout | Any Page | Click Logout button |

## 📦 Project Built With

✅ React 18 + TypeScript
✅ Firebase (Auth + Firestore)
✅ Tailwind CSS
✅ Vite (Fast Build Tool)
✅ React Router (Navigation)

## 🎨 Available Expense Categories

- Housing
- Food
- Transportation
- Entertainment
- Utilities
- Healthcare
- Other

## 💡 Expense Frequency Options

- Monthly
- Yearly
- One-time

## ⚙️ Other Commands

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview

# Check for linting issues
npm run lint
```

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
# The app will try another port automatically
# Check the terminal output for the new port
```

**Changes not reflecting?**
- Hard refresh the browser (Ctrl+Shift+R)
- Clear browser cache

**Can't login?**
- Verify internet connection
- Ensure Firebase is accessible
- Check browser console (F12) for errors

## 📱 Test Credentials

Create your own account or test with:
- Email: test@example.com
- Password: (set during signup)

## 🔐 Security Notes

- Your data is stored securely in Firebase
- Each user only sees their own data
- All passwords are encrypted by Firebase Auth

## 📞 Need Help?

1. Check browser console (F12) for error messages
2. Review SETUP_GUIDE.md for detailed documentation
3. Check README.md for more information

---

**You're all set! Start the dev server and begin tracking your expenses! 💰**
