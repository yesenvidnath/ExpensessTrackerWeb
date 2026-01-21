import { 
  ref, 
  set, 
  get, 
  update, 
  remove
} from 'firebase/database';
import { db } from '@/config/firebase';
import { Income, Expense, User } from '@/types';

// ===== USER PROFILE =====

export const createUserDocument = async (userId: string, email: string): Promise<void> => {
  try {
    console.log('Creating user record for:', userId);
    const userRef = ref(db, `users/${userId}`);
    await set(userRef, {
      id: userId,
      email: email,
      name: email.split('@')[0],
      profileImage: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    console.log('User record created successfully');
  } catch (error) {
    console.error('Error creating user record:', error);
    throw error;
  }
};

export const getUserDocument = async (userId: string): Promise<User | null> => {
  try {
    const userRef = ref(db, `users/${userId}`);
    const snapshot = await get(userRef);
    if (snapshot.exists()) {
      return {
        ...snapshot.val(),
        createdAt: new Date(snapshot.val().createdAt),
        updatedAt: new Date(snapshot.val().updatedAt),
      } as User;
    }
    return null;
  } catch (error) {
    console.error('Error getting user record:', error);
    throw error;
  }
};

// ===== USER EXPENSES =====

export const getUserExpenses = async (userId: string): Promise<Expense[]> => {
  try {
    const expensesRef = ref(db, `users/${userId}/expenses`);
    const snapshot = await get(expensesRef);
    if (snapshot.exists()) {
      const expensesObj = snapshot.val();
      return Object.keys(expensesObj).map(id => ({
        id,
        ...expensesObj[id],
        date: new Date(expensesObj[id].date),
        createdAt: new Date(expensesObj[id].createdAt),
        updatedAt: new Date(expensesObj[id].updatedAt),
      })) as Expense[];
    }
    return [];
  } catch (error) {
    console.error('Error fetching expenses:', error);
    throw error;
  }
};

export const addExpense = async (userId: string, expense: Omit<Expense, 'id'>): Promise<string> => {
  try {
    const expenseId = Date.now().toString();
    const expenseRef = ref(db, `users/${userId}/expenses/${expenseId}`);
    await set(expenseRef, {
      ...expense,
      date: new Date(expense.date).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    return expenseId;
  } catch (error) {
    console.error('Error adding expense:', error);
    throw error;
  }
};

export const updateExpense = async (userId: string, expenseId: string, expense: Partial<Expense>): Promise<void> => {
  try {
    const expenseRef = ref(db, `users/${userId}/expenses/${expenseId}`);
    const updateData: any = {
      ...expense,
      updatedAt: new Date().toISOString(),
    };
    if (expense.date) {
      updateData.date = new Date(expense.date).toISOString();
    }
    await update(expenseRef, updateData);
  } catch (error) {
    console.error('Error updating expense:', error);
    throw error;
  }
};

export const deleteExpense = async (userId: string, expenseId: string): Promise<void> => {
  try {
    const expenseRef = ref(db, `users/${userId}/expenses/${expenseId}`);
    await remove(expenseRef);
  } catch (error) {
    console.error('Error deleting expense:', error);
    throw error;
  }
};

// ===== USER INCOMES =====

export const getUserIncomes = async (userId: string): Promise<Income[]> => {
  try {
    const incomesRef = ref(db, `users/${userId}/incomes`);
    const snapshot = await get(incomesRef);
    if (snapshot.exists()) {
      const incomesObj = snapshot.val();
      return Object.keys(incomesObj).map(id => ({
        id,
        ...incomesObj[id],
        createdAt: new Date(incomesObj[id].createdAt),
        updatedAt: new Date(incomesObj[id].updatedAt),
      })) as Income[];
    }
    return [];
  } catch (error) {
    console.error('Error fetching incomes:', error);
    throw error;
  }
};

export const addIncome = async (userId: string, income: Omit<Income, 'id'>): Promise<string> => {
  try {
    const incomeId = Date.now().toString();
    const incomeRef = ref(db, `users/${userId}/incomes/${incomeId}`);
    await set(incomeRef, {
      ...income,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    return incomeId;
  } catch (error) {
    console.error('Error adding income:', error);
    throw error;
  }
};

export const updateIncome = async (userId: string, incomeId: string, income: Partial<Income>): Promise<void> => {
  try {
    const incomeRef = ref(db, `users/${userId}/incomes/${incomeId}`);
    await update(incomeRef, {
      ...income,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating income:', error);
    throw error;
  }
};

export const deleteIncome = async (userId: string, incomeId: string): Promise<void> => {
  try {
    const incomeRef = ref(db, `users/${userId}/incomes/${incomeId}`);
    await remove(incomeRef);
  } catch (error) {
    console.error('Error deleting income:', error);
    throw error;
  }
};
