import React, {useState} from 'react';
import { TextField, Button, Card, CardContent, Typography } from '@mui/material';
import API from '../api';

export default function Register({onAuth}) {
  const [form, setForm] = useState({name:'', email:'', password:''});
  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', form);
      if (res.data.token) onAuth(res.data.user, res.data.token);
    } catch (err) {
      alert(err.response?.data?.message || 'Lỗi đăng ký');
    }
  };
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>Đăng ký</Typography>
        <form onSubmit={submit} style={{display:'grid', gap:12}}>
          <TextField label="Họ tên" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          <TextField label="Email" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          <TextField label="Mật khẩu" type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
          <Button type="submit" variant="contained">Đăng ký</Button>
        </form>
      </CardContent>
    </Card>
  );
}
