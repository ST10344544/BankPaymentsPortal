import React, { useState, useEffect } from 'react';
import { Button, Box, Typography, Alert, Table, TableBody, TableCell, TableHead, TableRow, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { getPendingPayments, verifyPayment, submitPayment, setAuthToken, Payment } from '../api/api';

const EmployeeDashboard: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        setLoading(true);
        const data = await getPendingPayments();
        console.log('Fetched payments:', data);
        setPayments(data);
      } catch (err) {
        console.error('Error fetching payments:', err);
        setError('Failed to load payments.');
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  const handleVerify = async (id: number) => {
    try {
      await verifyPayment(id);
      setPayments(payments.filter((p) => p.id !== id || p.status !== 'Pending'));
    } catch (err) {
      setError('Failed to verify payment.');
    }
  };

  const handleSubmit = async (id: number) => {
    try {
      await submitPayment(id);
      setPayments(payments.filter((p) => p.id !== id));
    } catch (err) {
      setError('Failed to submit payment.');
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Employee Dashboard
      </Typography>
      <Button variant="outlined" onClick={handleLogout} sx={{ mb: 2 }}>
        Logout
      </Button>
      {error && <Alert severity="error">{error}</Alert>}
      {loading && <CircularProgress />}
      {!loading && payments.length === 0 && (
        <Typography>No pending payments available.</Typography>
      )}
      {!loading && payments.length > 0 && (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Currency</TableCell>
              <TableCell>Payee Account</TableCell>
              <TableCell>SWIFT Code</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell>{payment.id}</TableCell>
                <TableCell>{payment.customer.fullName}</TableCell>
                <TableCell>{payment.amount}</TableCell>
                <TableCell>{payment.currency}</TableCell>
                <TableCell>{payment.payeeAccount}</TableCell>
                <TableCell>{payment.swiftCode}</TableCell>
                <TableCell>{payment.status}</TableCell>
                <TableCell>
                  {payment.status === 'Pending' && (
                    <Button onClick={() => handleVerify(payment.id)} color="primary">
                      Verify
                    </Button>
                  )}
                  {payment.status === 'Verified' && (
                    <Button onClick={() => handleSubmit(payment.id)} color="primary">
                      Submit
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Box>
  );
};

export default EmployeeDashboard;