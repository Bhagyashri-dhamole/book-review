import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Box } from '@mui/material';
import api from '../api';

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await api.post('/auth/register', form);
      setMsg('Registered! You can login now.');
    } catch (e) {
      setMsg(e.response?.data?.error || 'Failed');
    }
  };

  return (
    <Paper sx={{ p:3, maxWidth: 420, mx:'auto' }}>
      <Typography variant="h5" sx={{ mb:2 }}>Register</Typography>
      <Box component="form" onSubmit={submit}>
        <TextField fullWidth label="Name" margin="normal" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <TextField fullWidth label="Email" margin="normal" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <TextField fullWidth label="Password" margin="normal" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        <Button type="submit" variant="contained" fullWidth sx={{ mt:2 }}>Register</Button>
        {msg && <Typography color="primary" sx={{ mt:2 }}>{msg}</Typography>}
      </Box>
    </Paper>
  );
}
