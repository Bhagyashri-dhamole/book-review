import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/');
    } catch (e) {
      setMsg(e.response?.data?.error || 'Failed');
    }
  };

  return (
    <Paper sx={{ p:3, maxWidth: 420, mx:'auto' }}>
      <Typography variant="h5" sx={{ mb:2 }}>Login</Typography>
      <Box component="form" onSubmit={submit}>
        <TextField fullWidth label="Email" margin="normal" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <TextField fullWidth label="Password" margin="normal" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        <Button type="submit" variant="contained" fullWidth sx={{ mt:2 }}>Login</Button>
        {msg && <Typography color="error" sx={{ mt:2 }}>{msg}</Typography>}
      </Box>
    </Paper>
  );
}
