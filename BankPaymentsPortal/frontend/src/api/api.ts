import axios, { AxiosInstance } from 'axios';

const API_URL = 'https://localhost:5001/api';

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

let token: string | null = null;

export const setAuthToken = (newToken: string | null) => {
  token = newToken;
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    console.log('Auth token set:', token.substring(0, 20) + '...');
  } else {
    delete api.defaults.headers.common['Authorization'];
    console.log('Auth token removed');
  }
};

export interface RegisterData {
  userName: string;
  fullName: string;
  idNumber: string;
  accountNumber: string;
  password: string;
}

export interface LoginData {
  userName: string;
  accountNumber?: string;
  password: string;
}

export interface PaymentData {
  amount: string; 
  currency: string;
  provider: string;
  payeeAccount: string;
  swiftCode: string;
}

export interface Payment {
  id: number;
  amount: number;
  currency: string;
  provider: string;
  payeeAccount: string;
  swiftCode: string;
  status: string;
  customerId: string;
  customer: { fullName: string };
}

export const register = async (data: RegisterData) => {
  const response = await api.post('/Auth/register', data);
  return response.data;
};

export const login = async (data: LoginData) => {
  const response = await api.post('/Auth/login', data);
  console.log('Login response:', response.data);
  return response.data;
};

export const createPayment = async (data: PaymentData) => {
  console.log('Creating payment with data:', data);
  console.log('Current auth token:', token ? token.substring(0, 20) + '...' : 'No token');
  const response = await api.post('/Payments', data);
  return response.data;
};

export const getPendingPayments = async () => {
  const response = await api.get<Payment[]>('/Payments');
  return response.data;
};

export const verifyPayment = async (id: number) => {
  const response = await api.post(`/Payments/${id}/verify`);
  return response.data;
};

export const submitPayment = async (id: number) => {
  const response = await api.post(`/Payments/${id}/submit`);
  return response.data;
};