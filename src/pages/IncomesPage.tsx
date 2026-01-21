import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  getUserIncomes, 
  addIncome, 
  updateIncome, 
  deleteIncome 
} from '@/services/firebaseService';
import { Income } from '@/types';

const IncomesPage: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    amount: string;
    frequency: 'monthly' | 'yearly' | 'one-time';
    isPrimary: boolean;
  }>({
    name: '',
    amount: '',
    frequency: 'monthly',
    isPrimary: false,
  });

  useEffect(() => {
    if (currentUser) {
      loadIncomes();
    }
  }, [currentUser]);

  const loadIncomes = async () => {
    try {
      setLoading(true);
      const data = await getUserIncomes(currentUser!.uid);
      setIncomes(data);
    } catch (error) {
      console.error('Error loading incomes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.amount) {
      alert('Please fill all fields');
      return;
    }

    try {
      const income: Omit<Income, 'id'> = {
        name: formData.name,
        amount: parseFloat(formData.amount),
        frequency: formData.frequency,
        isPrimary: formData.isPrimary,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      if (editingId) {
        await updateIncome(currentUser!.uid, editingId, income);
      } else {
        await addIncome(currentUser!.uid, income);
      }

      loadIncomes();
      setShowForm(false);
      setEditingId(null);
      setFormData({
        name: '',
        amount: '',
        frequency: 'monthly',
        isPrimary: false,
      });
    } catch (error) {
      console.error('Error saving income:', error);
      alert('Error saving income');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this income?')) {
      try {
        await deleteIncome(currentUser!.uid, id);
        loadIncomes();
      } catch (error) {
        console.error('Error deleting income:', error);
        alert('Error deleting income');
      }
    }
  };

  const handleEdit = (income: Income) => {
    setFormData({
      name: income.name,
      amount: income.amount.toString(),
      frequency: income.frequency,
      isPrimary: income.isPrimary,
    });
    setEditingId(income.id || null);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const totalIncome = incomes.reduce((sum, income) => sum + income.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex gap-4">
            <h1 className="text-3xl font-bold text-gray-900">Incomes</h1>
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg"
            >
              Dashboard
            </button>
          </div>
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900">Total Monthly Income</h2>
          <p className="text-4xl font-bold text-green-600 mt-2">
            ${totalIncome.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </p>
        </div>

        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({
              name: '',
              amount: '',
              frequency: 'monthly',
              isPrimary: false,
            });
          }}
          className="mb-6 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg"
        >
          {showForm ? 'Cancel' : 'Add Income'}
        </button>

        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Salary"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Amount</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Frequency</label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value as 'monthly' | 'yearly' | 'one-time' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                  <option value="one-time">One-time</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isPrimary}
                    onChange={(e) => setFormData({ ...formData, isPrimary: e.target.checked })}
                    className="mr-2"
                  />
                  <span className="text-gray-700">Primary Income Source</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg"
            >
              {editingId ? 'Update Income' : 'Add Income'}
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {incomes.map((income) => (
            <div key={income.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{income.name}</h3>
                  {income.isPrimary && (
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mt-2">
                      Primary
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(income)}
                    className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 text-sm rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(income.id!)}
                    className="bg-red-500 hover:bg-red-600 text-white py-1 px-2 text-sm rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-3xl font-bold text-green-600 mb-2">
                ${income.amount.toLocaleString('en-US', { maximumFractionDigits: 2 })}
              </p>
              <p className="text-gray-600 text-sm capitalize">{income.frequency}</p>
            </div>
          ))}
        </div>

        {incomes.length === 0 && (
          <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
            No income sources yet. Add one to get started!
          </div>
        )}
      </main>
    </div>
  );
};

export default IncomesPage;
