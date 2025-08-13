import React, {useEffect, useState} from 'react';
import { Grid, Card, CardContent, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import API from '../api';

export default function Dashboard(){
  const [surveys, setSurveys] = useState([]);
  useEffect(()=>{ API.get('/surveys').then(r=>setSurveys(r.data)).catch(()=>{}); }, []);
  return (
    <>
      <Typography variant="h5" gutterBottom>Danh sách khảo sát</Typography>
      <Grid container spacing={2}>
        {surveys.map(s => (
          <Grid item xs={12} sm={6} key={s._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{s.title}</Typography>
                <Typography variant="body2" sx={{mb:1}}>{s.description}</Typography>
                <Button component={RouterLink} to={`/survey/${s._id}`}>Tham gia</Button>
                <Button component={RouterLink} to={`/results/${s._id}`} sx={{ml:1}}>Kết quả</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
