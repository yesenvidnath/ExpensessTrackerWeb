# Expenses Track - React Native Web App

A modern expense tracking application built with React Native Web, Firebase, and Tailwind CSS.

## Features

- **User Authentication**: Sign up and login with Firebase Authentication
- **Dashboard**: View summary of incomes and expenses
- **Income Management**: Add, edit, and delete income sources
- **Expense Tracking**: Track expenses with categories and recurring options
- **Real-time Sync**: All data synced with Firebase Firestore
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Firebase account

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ExpensessWeb
```

2. Install dependencies
```bash
npm install
```

3. Environment Setup
The Firebase credentials are already configured in `src/config/firebase.ts`. No additional setup needed.

## Development

Start the development server:
```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

## Build

Create a production build:
```bash
npm run build
```

## Project Structure

```
src/
├── components/       # Reusable UI components
├── config/          # Configuration files (Firebase)
├── contexts/        # React Context for state management (Auth)
├── pages/           # Page components (Login, Signup, Dashboard)
├── services/        # Firebase services and API calls
├── types/           # TypeScript type definitions
├── App.tsx          # Main app component with routing
├── main.tsx         # Entry point
└── index.css        # Global styles with Tailwind
```

## Database Structure

The Firebase Firestore database is organized as follows:

```
users/
├── {userId}/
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
│   │       ├── frequency: 'monthly' | 'yearly' | 'one-time'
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

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Technologies Used

- **React 18** - UI library
- **React Native Web** - Cross-platform web support
- **Firebase** - Backend and Authentication
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing

## Getting Started

1. Create an account or login
2. View your financial overview on the dashboard
3. Add income sources from the incomes section
4. Track your expenses with categories
5. Monitor your balance and spending patterns

## Security Notes

- Firebase credentials are embedded in the app for demonstration. In production, consider using environment variables and Firebase security rules.
- All user data is stored securely in Firebase Firestore with appropriate security rules.

## Support

For issues or feature requests, please create an issue in the repository.
