import { Box, Grid, Paper, Typography, IconButton, AppBar, Toolbar } from '@mui/material';
import { Brightness4, Brightness7, Logout } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';

const Dashboard = () => {
  const navigate = useNavigate();
  const { username, logout, isDarkMode, setIsDarkMode } = useStore();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cards = [
    { title: 'Total Users', value: '1,234' },
    { title: 'Current Users', value: '891' },
    { title: 'Total Revenue', value: '12,345' },
    { title: 'Our Projects', value: '45' },
  ];

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Welcome to our dashboard, {username}
          </Typography>
          <IconButton color="inherit" onClick={() => setIsDarkMode(!isDarkMode)}>
            {isDarkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
          <IconButton color="inherit" onClick={handleLogout}>
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
          {cards.map((card) => (
              <Paper
                sx={{
                  p: 3,
                  textAlign: 'center',
                  height: '100%',
                }}
                elevation={3}
              >
                <Typography variant="h6" gutterBottom>
                  {card.title}
                </Typography>
                <Typography variant="h4">{card.value}</Typography>
              </Paper>
          ))}
      </Box>
    </Box>
  );
};

export default Dashboard;
