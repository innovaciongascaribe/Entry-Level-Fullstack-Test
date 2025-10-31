import React from 'react';
import { useForm } from 'react-hook-form';
import { Container, Box, TextField, Button, Typography, Paper } from '@mui/material';

function Login({ onLogin }) {
  const { register, handleSubmit, formState: { errors }, setError } = useForm();

  const onSubmit = (data) => {
    // Check if both email and password are "admin"
    if (data.email === 'admin' && data.password === 'admin') {
      // Login successful
      onLogin({ firstName: 'Admin' });
    } else {
      // Login failed
      setError('password', {
        type: 'manual',
        message: 'Invalid credentials',
      });
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Paper elevation={3} sx={{ padding: 4, width: '100%' }}>
          <Typography component="h1" variant="h5" align="center" gutterBottom>
            Login
          </Typography>
          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              fullWidth
              label="Email"
              autoComplete="email"
              autoFocus
              {...register('email', {
                required: 'Email is required',
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
            <TextField
              margin="normal"
              fullWidth
              label="Password"
              type="password"
              autoComplete="current-password"
              {...register('password', {
                required: 'Password is required',
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Sign In
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}

export default Login;
