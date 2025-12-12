import { Box, Button, Container, Paper, TextField, Typography } from '@mui/material'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'

export default function Register() {
    const { control, handleSubmit, formState: { errors }, setError } = useForm();
    
      const onSubmit = (data) => {
        // Check if both email and password are correct
        if (data.email === 'admin@example.com' && data.password === 'admin') {
          // Login successful
         
        } else {
          // Login failed
          setError('password', {
            type: 'manual',
            message: 'Credenciales inválidas',
          });
        }
      };
  return (
    <div>
      <h1>register page</h1>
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
            Registrate
          </Typography>
          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1 }}>
            <Controller
              name="nombre"
              control={control}
              defaultValue=""
              rules={{
                required: 'El Nombre es requerido',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Dirección de Nombre inválida',
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  margin="normal"
                  fullWidth
                  label="Nombre"
                  type="text"
                  autoComplete="Nombre"
                  autoFocus
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              )}
            />
            <Controller
              name="apellido"
              control={control}
              defaultValue=""
              rules={{
                required: 'La Apellido es requerida',
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  margin="normal"
                  fullWidth
                  label="Apellido"
                  type="text"
                  autoComplete="Apellido"
                  error={!!errors.password}
                  helperText={errors.password?.message}
                />
              )}
            />
             <Controller
              name="email"
              control={control}
              defaultValue=""
              rules={{
                required: 'La Apellido es requerida',
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  margin="normal"
                  fullWidth
                  label="Email"
                  type="text"
                  autoComplete="email"
                  error={!!errors.password}
                  helperText={errors.password?.message}
                />
              )}
            />
             <Controller
              name="Contraseña"
              control={control}
              defaultValue=""
              rules={{
                required: 'La Apellido es requerida',
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  margin="normal"
                  fullWidth
                  label="Contraseña"
                  type="password"
                  autoComplete="contraseña"
                  error={!!errors.password}
                  helperText={errors.password?.message}
                />
              )}
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Registrar
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
    </div>
  )
}
