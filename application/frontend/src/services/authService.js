import api from './api';

const register = async ({ name, email, password }) => {
  const { data } = await api.post('/auth/register', { name, email, password });
  return data;
};

const login = async ({ email, password }) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
};

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

const getProfile = async () => {
  const { data } = await api.get('/users/profile');
  return data;
};

const getBalance = async () => {
  const { data } = await api.get('/users/balance');
  return data;
};

const transferMoney = async ({ receiverEmail, amount }) => {
  const { data } = await api.post('/transactions/transfer', { receiverEmail, amount });
  return data;
};

const getTransactions = async () => {
  const { data } = await api.get('/transactions');
  return data;
};

export default {
  register,
  login,
  logout,
  getProfile,
  getBalance,
  transferMoney,
  getTransactions,
};
