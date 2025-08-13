import React, {useState} from 'react';
import { TextField, Button, Card, CardContent, Typography, MenuItem } from '@mui/material';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function CreateSurvey(){
  const nav = useNavigate();
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [questions, setQuestions] = useState([]);

  const addQuestion = () => setQuestions(qs => [...qs, { text: '', type: 'single', options: [''] }]);
  const addOption = (i) => setQuestions(qs => qs.map((q,idx)=> idx===i?{...q, options:[...q.options,'']}:q));
  const updateQ = (i, key, val) => setQuestions(qs => qs.map((q,idx)=> idx===i?{...q,[key]:val}:q));
  const updateOption = (i, oi, val) => setQuestions(qs => qs.map((q,idx)=> {
    if (idx!==i) return q;
    const options = q.options.map((o,j)=> j===oi?val:o);
    return {...q, options};
  }));

  const submit = async (e) => {
    e.preventDefault();
    const payload = { title, description: desc, questions: questions.map(q=>({
      text: q.text, type: q.type, options: q.type==='text' ? [] : q.options.map(o=>({text:o}))
    }))};
    try {
      const res = await API.post('/surveys', payload);
      if (res.data._id) nav('/');
    } catch (err) { alert(err.response?.data?.message || 'Lỗi tạo khảo sát'); }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Tạo khảo sát</Typography>
        <form onSubmit={submit} style={{display:'grid', gap:12}}>
          <TextField label="Tiêu đề" required value={title} onChange={e=>setTitle(e.target.value)} />
          <TextField label="Mô tả" value={desc} onChange={e=>setDesc(e.target.value)} multiline rows={2} />
          <Button onClick={addQuestion}>+ Thêm câu hỏi</Button>
          {questions.map((q,i)=> (
            <Card variant="outlined" key={i} sx={{p:2}}>
              <TextField label={`Câu hỏi ${i+1}`} value={q.text} onChange={e=>updateQ(i,'text',e.target.value)} fullWidth />
              <TextField select label="Loại" value={q.type} onChange={e=>updateQ(i,'type',e.target.value)} sx={{mt:1}}>
                <MenuItem value="single">Một lựa chọn</MenuItem>
                <MenuItem value="multiple">Nhiều lựa chọn</MenuItem>
                <MenuItem value="text">Text</MenuItem>
              </TextField>
              {q.type !== 'text' && (
                <>
                  <Button onClick={()=>addOption(i)} sx={{mt:1}}>+ Thêm lựa chọn</Button>
                  {q.options.map((opt,oi)=> (
                    <TextField key={oi} value={opt} onChange={e=>updateOption(i,oi,e.target.value)} sx={{mt:1}} placeholder={`Lựa chọn ${oi+1}`} fullWidth />
                  ))}
                </>
              )}
            </Card>
          ))}
          <Button type="submit" variant="contained">Tạo</Button>
        </form>
      </CardContent>
    </Card>
  );
}
