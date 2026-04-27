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
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import '../styles/auth.scss';

export const RegisterPage = ({ onRegister, onLoginClick }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone) => {
    const re = /^[0-9]{10,15}$/;
    return re.test(phone);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Phone must be 10-15 digits';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const newUser = {
        id: Date.now(),
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: 'user',
        registeredAt: new Date().toLocaleDateString(),
      };

      localStorage.setItem(`user_${newUser.email}`, JSON.stringify(newUser));
      setSuccessMessage('Registration successful! Please login to continue.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
      });

      setLoading(false);
      setTimeout(() => {
        onLoginClick();
      }, 2000);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    });
    setErrors({});
    setSuccessMessage('');
  };

  return (
    <Box className="auth-container">
      <Box className="auth-wrapper">
        <Card className="auth-card">
          <CardContent>
            <Box className="auth-header">
              <PersonAddIcon sx={{ fontSize: 40, color: '#667eea', mb: 1 }} />
              <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                Officer Registration
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Create your account to report crimes
              </Typography>
            </Box>

            {successMessage && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {successMessage}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Box className="form-group">
                <label>Full Name *</label>
                <TextField
                  fullWidth
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  error={!!errors.fullName}
                  helperText={errors.fullName}
                  variant="outlined"
                  size="small"
                />
              </Box>

              <Box className="form-group">
                <label>Email *</label>
                <TextField
                  fullWidth
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@police.gov"
                  error={!!errors.email}
                  helperText={errors.email}
                  variant="outlined"
                  size="small"
                />
              </Box>

              <Box className="form-group">
                <label>Phone Number *</label>
                <TextField
                  fullWidth
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-15 digit phone number"
                  error={!!errors.phone}
                  helperText={errors.phone}
                  variant="outlined"
                  size="small"
                />
              </Box>

              <Box className="form-group">
                <label>Password *</label>
                <TextField
                  fullWidth
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min 6 characters"
                  error={!!errors.password}
                  helperText={errors.password}
                  variant="outlined"
                  size="small"
                />
              </Box>

              <Box className="form-group">
                <label>Confirm Password *</label>
                <TextField
                  fullWidth
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword}
                  variant="outlined"
                  size="small"
                />
              </Box>

              <Box className="form-actions">
                <Button
                  fullWidth
                  variant="contained"
                  type="submit"
                  disabled={loading}
                  sx={{ mb: 1 }}
                >
                  {loading ? <CircularProgress size={24} /> : 'Register'}
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  type="button"
                  onClick={handleReset}
                >
                  Clear
                </Button>
              </Box>
            </form>

            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Typography variant="body2">
                Already have an account?{' '}
                <Link
                  onClick={onLoginClick}
                  sx={{ cursor: 'pointer', fontWeight: 600, color: '#667eea' }}
                >
                  Login here
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};
