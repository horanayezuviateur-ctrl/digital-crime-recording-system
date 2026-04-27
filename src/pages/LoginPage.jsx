import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Link,
  Alert,
  CircularProgress,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import '../styles/auth.scss';

export const LoginPage = ({ onLoginSuccess, onRegisterClick }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetPassword, setResetPassword] = useState('');
  const [resetSuccess, setResetSuccess] = useState('');

  const ADMIN_EMAIL = 'admin@police.gov';
  const ADMIN_PASSWORD = 'admin123';

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and password are required');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      // Admin login logic
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        const adminUser = {
          id: 0,
          fullName: 'Admin',
          email: ADMIN_EMAIL,
          role: 'admin',
        };
        localStorage.setItem('currentUser', JSON.stringify(adminUser));
        localStorage.setItem('userRole', 'admin');
        setLoading(false);
        onLoginSuccess(adminUser);
        return;
      }

      // Regular user login logic
      const storedUser = localStorage.getItem(`user_${email}`);
      if (storedUser) {
        const user = JSON.parse(storedUser);
        if (user.password === password) {
          const userData = {
            ...user,
            role: 'user',
          };
          localStorage.setItem('currentUser', JSON.stringify(userData));
          localStorage.setItem('userRole', 'user');
          setLoading(false);
          onLoginSuccess(userData);
        } else {
          setError('Invalid password');
          setLoading(false);
        }
      } else {
        setError('Invalid email or password');
        setLoading(false);
      }
    }, 1500);

  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setError('');
    setResetSuccess('');
    if (!resetEmail || !resetPassword) {
      setError('Email and new password are required');
      return;
    }
    if (resetEmail === ADMIN_EMAIL) {
      setError('Admin password cannot be reset here.');
      return;
    }
    const storedUser = localStorage.getItem(`user_${resetEmail}`);
    if (storedUser) {
      const user = JSON.parse(storedUser);
      user.password = resetPassword;
      localStorage.setItem(`user_${resetEmail}`, JSON.stringify(user));
      setResetSuccess('Password reset successful! You can now log in.');
      setShowReset(false);
      setResetEmail('');
      setResetPassword('');
    } else {
      setError('No user found with that email.');
    }
  };



  return (
    <Box className="auth-container">
      <Box className="auth-wrapper">
        <Card className="auth-card">
          <CardContent>
            <Box className="auth-header">
              <LoginIcon sx={{ fontSize: 40, color: '#667eea', mb: 1 }} />
              <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                Crime Portal Login
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Access the digital crime management system
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            {resetSuccess && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {resetSuccess}
              </Alert>
            )}

            {!showReset ? (
              <>
                <form onSubmit={handleLogin}>
                  <Box className="form-group">
                    <label>Email Address *</label>
                    <TextField
                      fullWidth
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="officer@police.gov"
                      variant="outlined"
                      size="small"
                    />
                  </Box>

                  <Box className="form-group">
                    <label>Password *</label>
                    <TextField
                      fullWidth
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      variant="outlined"
                      size="small"
                    />
                  </Box>

                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                    }
                    label="Remember me"
                    sx={{ mb: 2 }}
                  />

                  <Button
                    fullWidth
                    variant="contained"
                    type="submit"
                    disabled={loading}
                    sx={{ py: 1.5, mb: 2 }}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Login'}
                  </Button>
                </form>
                <Box sx={{ textAlign: 'right', mb: 2 }}>
                  <Link
                    sx={{ cursor: 'pointer', fontWeight: 600, color: '#667eea' }}
                    onClick={() => {
                      setShowReset(true);
                      setError('');
                      setResetSuccess('');
                    }}
                  >
                    Forgot password?
                  </Link>
                </Box>
              </>
            ) : (
              <form onSubmit={handleResetPassword}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Reset Password
                </Typography>
                <Box className="form-group">
                  <label>Email Address *</label>
                  <TextField
                    fullWidth
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="Enter your email"
                    variant="outlined"
                    size="small"
                  />
                </Box>
                <Box className="form-group">
                  <label>New Password *</label>
                  <TextField
                    fullWidth
                    type="password"
                    value={resetPassword}
                    onChange={(e) => setResetPassword(e.target.value)}
                    placeholder="Enter new password"
                    variant="outlined"
                    size="small"
                  />
                </Box>
                <Button
                  fullWidth
                  variant="contained"
                  type="submit"
                  sx={{ py: 1.5, mb: 2 }}
                >
                  Reset Password
                </Button>
                <Box sx={{ textAlign: 'right' }}>
                  <Link
                    sx={{ cursor: 'pointer', fontWeight: 600, color: '#667eea' }}
                    onClick={() => {
                      setShowReset(false);
                      setError('');
                      setResetSuccess('');
                    }}
                  >
                    Back to login
                  </Link>
                </Box>
              </form>
            )}

            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Typography variant="body2">
                Don't have an account?{' '}
                <Link
                  onClick={onRegisterClick}
                  sx={{ cursor: 'pointer', fontWeight: 600, color: '#667eea' }}
                >
                  Register here
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};
