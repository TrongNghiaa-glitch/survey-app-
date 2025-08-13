import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, Typography, Button, List, ListItem } from '@mui/material';
import API from '../api';

export default function ViewResults(){
  const { id } = useParams();
  const [survey, setSurvey] = useState(null);
  useEffect(()=>{ API.get(`/surveys/${id}`).then(r=>setSurvey(r.data)).catch(()=>{}); }, [id]);

  const download = async () => {
    try {
      const res = await API.get(`/surveys/${id}/export`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `survey_${id}_responses.csv`;
      a.click();
    } catch (err) { alert('Lỗi xuất'); }
  };

  if (!survey) return <div>Loading...</div>;
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Kết quả: {survey.title}</Typography>
        {survey.questions.map((q, i)=> (
          <div key={i}>
            <Typography sx={{mt:2}}>{i+1}. {q.text}</Typography>
            {q.type === 'text' ? (
              <Typography variant="body2">Câu trả lời dạng văn bản xuất ở CSV</Typography>
            ) : (
              <List>
                {q.options.map((opt,oi)=> (
                  <ListItem key={oi}>{opt.text} — {opt.votes || 0} votes</ListItem>
                ))}
              </List>
            )}
          </div>
        ))}
        <Button variant="contained" sx={{mt:2}} onClick={download}>Export CSV</Button>
      </CardContent>
    </Card>
  );
}
