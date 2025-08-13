import React, {useEffect, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, Typography, Button, TextField, FormControlLabel, Checkbox, Radio, RadioGroup } from '@mui/material';
import API from '../api';

export default function TakeSurvey(){
  const { id } = useParams();
  const nav = useNavigate();
  const [survey, setSurvey] = useState(null);
  const [answers, setAnswers] = useState({});

  useEffect(()=>{ API.get(`/surveys/${id}`).then(r=>setSurvey(r.data)).catch(()=>{}); }, [id]);

  const handleOption = (qIdx, type, optIdx) => {
    setAnswers(a => {
      const prev = a[qIdx] || {};
      if (type === 'single') return {...a, [qIdx]: { selectedOptions: [optIdx] }};
      if (type === 'multiple') {
        const set = new Set(prev.selectedOptions || []);
        if (set.has(optIdx)) set.delete(optIdx); else set.add(optIdx);
        return {...a, [qIdx]: { selectedOptions: Array.from(set) }};
      }
      return a;
    });
  };

  const handleText = (qIdx, text) => setAnswers(a => ({...a, [qIdx]: { text }}));

  const submit = async (e) => {
    e.preventDefault();
    if (!survey) return;
    for (let i=0;i<survey.questions.length;i++){
      const q = survey.questions[i];
      const a = answers[i] || {};
      if (q.type === 'text') {
        if (!a.text || a.text.trim()==='') {
          alert(`Vui lòng trả lời câu ${i+1}`);
          return;
        }
      } else {
        if (!a.selectedOptions || a.selectedOptions.length===0) {
          alert(`Vui lòng chọn ít nhất 1 đáp án cho câu ${i+1}`);
          return;
        }
      }
    }
    if (!window.confirm('Xác nhận nộp bài? Bạn chỉ được trả lời 1 lần.')) return;
    const answersArray = survey.questions.map((q, i) => {
      const a = answers[i] || {};
      return {
        questionId: q._id,
        selectedOptions: a.selectedOptions || [],
        text: a.text || ''
      };
    });
    try {
      const res = await API.post('/responses', { surveyId: survey._id, answers: answersArray });
      if (res.data.id) {
        alert('Gửi thành công');
        nav('/');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Lỗi gửi');
    }
  };

  if (!survey) return <div>Loading...</div>;
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{survey.title}</Typography>
        <Typography variant="body2" sx={{mb:2}}>{survey.description}</Typography>
        <form onSubmit={submit} style={{display:'grid', gap:12}}>
          {survey.questions.map((q,i)=> (
            <div key={q._id}>
              <Typography><strong>{i+1}.</strong> {q.text}</Typography>
              {q.type === 'text' ? (
                <TextField multiline rows={3} onChange={e=>handleText(i,e.target.value)} fullWidth />
              ) : (
                q.type === 'single' ? (
                  <RadioGroup>
                    {q.options.map((opt,oi)=> (
                      <FormControlLabel key={oi} value={oi} control={<Radio onChange={()=>handleOption(i,'single',oi)} />} label={opt.text} />
                    ))}
                  </RadioGroup>
                ) : (
                  q.options.map((opt,oi)=> (
                    <FormControlLabel key={oi} control={<Checkbox onChange={()=>handleOption(i,'multiple',oi)} />} label={opt.text} />
                  ))
                )
              )}
            </div>
          ))}
          <Button type="submit" variant="contained">Nộp</Button>
        </form>
      </CardContent>
    </Card>
  );
}
