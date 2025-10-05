import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Alert, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { createPayment, setAuthToken } from '../api/api';

const CustomerDashboard: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [payeeAccount, setPayeeAccount] = useState('');
  const [swiftCode, setSwiftCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await createPayment({
        amount: amount,
        currency,
        provider: 'SWIFT',
        payeeAccount,
        swiftCode,
      });
      setSuccess('Payment created successfully!');
      setAmount('');
      setPayeeAccount('');
      setSwiftCode('');
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to create payment. Check input values or login again.';
      const errorDetails = err.response?.data?.errors ? JSON.stringify(err.response.data.errors) : '';
      setError(`${errorMessage}${errorDetails ? `: ${errorDetails}` : ''}`);
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Customer Dashboard
      </Typography>
      <Button variant="outlined" onClick={handleLogout} sx={{ mb: 2 }}>
        Logout
      </Button>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      <form onSubmit={handleSubmit}>
        <TextField
          label="Amount"
          type="text"
          fullWidth
          margin="normal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <TextField
          select
          label="Currency"
          fullWidth
          margin="normal"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          required
        >
          {['USD', 'EUR', 'ZAR'].map((curr) => (
            <MenuItem key={curr} value={curr}>
              {curr}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Payee Account"
          fullWidth
          margin="normal"
          value={payeeAccount}
          onChange={(e) => setPayeeAccount(e.target.value)}
          required
        />
        <TextField
          label="SWIFT Code"
          fullWidth
          margin="normal"
          value={swiftCode}
          onChange={(e) => setSwiftCode(e.target.value)}
          required
        />
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Create Payment
        </Button>
      </form>
    </Box>
  );
};

export default CustomerDashboard;