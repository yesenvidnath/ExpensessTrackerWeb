import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getUserExpenses, getUserIncomes } from '@/services/firebaseService';
import { Expense, Income } from '@/types';

const DashboardPage: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      loadData();
    }
  }, [currentUser]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [expensesData, incomesData] = await Promise.all([
        getUserExpenses(currentUser!.uid),
        getUserIncomes(currentUser!.uid),
      ]);
      setExpenses(expensesData);
      setIncomes(incomesData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const totalIncome = incomes.reduce((sum, income) => sum + income.amount, 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const balance = totalIncome - totalExpenses;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Expenses Track</h1>
              <p className="text-gray-600 mt-1">{currentUser?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition"
            >
              Logout
            </button>
          </div>
          
          {/* Navigation */}
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 font-semibold"
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate('/incomes')}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 font-semibold"
            >
              Incomes
            </button>
            <button
              onClick={() => navigate('/expenses')}
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 font-semibold"
            >
              Expenses
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium mb-2">Total Income</h3>
            <p className="text-4xl font-bold text-green-600">
              ${totalIncome.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium mb-2">Total Expenses</h3>
            <p className="text-4xl font-bold text-red-600">
              ${totalExpenses.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium mb-2">Balance</h3>
            <p className={`text-4xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${balance.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>
        </div>

        {/* Incomes and Expenses */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Incomes */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Incomes</h2>
              <button
                onClick={() => navigate('/incomes')}
                className="text-blue-500 hover:text-blue-700 font-semibold"
              >
                View All →
              </button>
            </div>
            {incomes.length === 0 ? (
              <p className="text-gray-500">No incomes added yet</p>
            ) : (
              <div className="space-y-4">
                {incomes.slice(0, 3).map((income) => (
                  <div key={income.id} className="flex justify-between items-center border-b pb-3">
                    <div>
                      <p className="font-semibold text-gray-900">{income.name}</p>
                      <p className="text-sm text-gray-500 capitalize">{income.frequency}</p>
                    </div>
                    <p className="text-lg font-bold text-green-600">
                      ${income.amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Expenses */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Recent Expenses</h2>
              <button
                onClick={() => navigate('/expenses')}
                className="text-blue-500 hover:text-blue-700 font-semibold"
              >
                View All →
              </button>
            </div>
            {expenses.length === 0 ? (
              <p className="text-gray-500">No expenses added yet</p>
            ) : (
              <div className="space-y-4">
                {expenses.slice(0, 3).map((expense) => (
                  <div key={expense.id} className="flex justify-between items-center border-b pb-3">
                    <div>
                      <p className="font-semibold text-gray-900">{expense.name}</p>
                      <p className="text-sm text-gray-500">{expense.category}</p>
                    </div>
                    <p className="text-lg font-bold text-red-600">
                      ${expense.amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
