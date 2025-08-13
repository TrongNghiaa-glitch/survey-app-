import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function Header({user, logout}) {
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{borderBottom:1, borderColor:'divider'}}>
      <Toolbar>
        <Typography variant="h6" component={RouterLink} to="/" sx={{textDecoration:'none', color:'inherit', flexGrow:1}}>
          SurveyApp
        </Typography>
        <Box sx={{display:'flex', gap:1}}>
          {user ? (
            <>
              <Typography sx={{alignSelf:'center'}}>{user.name}</Typography>
              <Button component={RouterLink} to="/create" variant="outlined">Tạo khảo sát</Button>
              <Button onClick={logout} variant="contained">Đăng xuất</Button>
            </>
          ) : (
            <>
              <Button component={RouterLink} to="/login">Đăng nhập</Button>
              <Button component={RouterLink} to="/register" variant="contained">Đăng ký</Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
