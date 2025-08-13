import React, {useState} from 'react';
import { TextField, Button, Card, CardContent, Typography } from '@mui/material';
import API from '../api';

export default function Login({onAuth}) {
  const [form, setForm] = useState({email:'', password:''});
  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      if (res.data.token) onAuth(res.data.user, res.data.token);
    } catch (err) {
      alert(err.response?.data?.message || 'Lỗi đăng nhập');
    }
  };
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>Đăng nhập</Typography>
        <form onSubmit={submit} style={{display:'grid', gap:12}}>
          <TextField label="Email" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          <TextField label="Mật khẩu" type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
          <Button type="submit" variant="contained">Đăng nhập</Button>
        </form>
      </CardContent>
    </Card>
  );
}
