import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { login, setAuthToken } from '../api/api';

const Login: React.FC = () => {
  const [userName, setUserName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const payload: { userName: string; password: string; accountNumber?: string } = {
        userName,
        password,
      };
      if (accountNumber) {
        payload.accountNumber = accountNumber;
      }
      const data = await login(payload);
      setAuthToken(data.token);
      localStorage.setItem('token', data.token); 
      const payloadDecoded = JSON.parse(atob(data.token.split('.')[1]));
      const role = payloadDecoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
      if (role === 'Employee') {
        navigate('/employee');
      } else {
        navigate('/customer');
      }
    } catch (err) {
      setError('Login failed. Check credentials.');
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Login
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <form onSubmit={handleSubmit}>
        <TextField
          label="Username"
          fullWidth
          margin="normal"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />
        <TextField
          label="Account Number (optional for employees)"
          fullWidth
          margin="normal"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Login
        </Button>
      </form>
      <Button onClick={() => navigate('/register')} sx={{ mt: 2 }}>
        Register
      </Button>
    </Box>
  );
};

export default Login;