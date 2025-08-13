import React, {useEffect, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TextField, Button, Card, CardContent, Typography, MenuItem } from '@mui/material';
import API from '../api';

export default function EditSurvey(){
  const { id } = useParams();
  const nav = useNavigate();
  const [survey, setSurvey] = useState(null);

  useEffect(()=>{ API.get(`/surveys/${id}`).then(r=>setSurvey(r.data)).catch(()=>{}); }, [id]);

  const updateQ = (i, key, val) => setSurvey(s => ({...s, questions: s.questions.map((q,idx)=> idx===i?{...q,[key]:val}:q)}));
  const updateOption = (i, oi, val) => setSurvey(s => ({...s, questions: s.questions.map((q,idx)=> {
    if (idx!==i) return q;
    const options = q.options.map((o,j)=> j===oi?{...o,text:val}:o);
    return {...q, options};
  })}));

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = { title: survey.title, description: survey.description, questions: survey.questions.map(q=>({
        text: q.text, type: q.type, options: q.options.map(o=>({text:o.text||o}))
      }))};
      await API.put(`/surveys/${id}`, payload);
      nav('/');
    } catch (err) { alert('Lỗi cập nhật'); }
  };

  if (!survey) return <div>Loading...</div>;
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Chỉnh sửa khảo sát</Typography>
        <form onSubmit={submit} style={{display:'grid', gap:12}}>
          <TextField label="Tiêu đề" required value={survey.title} onChange={e=>setSurvey({...survey, title: e.target.value})} />
          <TextField label="Mô tả" value={survey.description} onChange={e=>setSurvey({...survey, description: e.target.value})} multiline rows={2} />
          {survey.questions.map((q,i)=> (
            <Card variant="outlined" key={i} sx={{p:2}}>
              <TextField label={`Câu hỏi ${i+1}`} value={q.text} onChange={e=>updateQ(i,'text',e.target.value)} fullWidth />
              <TextField select label="Loại" value={q.type} onChange={e=>updateQ(i,'type',e.target.value)} sx={{mt:1}}>
                <MenuItem value="single">Một lựa chọn</MenuItem>
                <MenuItem value="multiple">Nhiều lựa chọn</MenuItem>
                <MenuItem value="text">Text</MenuItem>
              </TextField>
              {q.type !== 'text' && (
                <>
                  {q.options.map((opt,oi)=> (
                    <TextField key={oi} value={opt.text||opt} onChange={e=>updateOption(i,oi,e.target.value)} sx={{mt:1}} placeholder={`Lựa chọn ${oi+1}`} fullWidth />
                  ))}
                </>
              )}
            </Card>
          ))}
          <Button type="submit" variant="contained">Lưu</Button>
        </form>
      </CardContent>
    </Card>
  );
}
