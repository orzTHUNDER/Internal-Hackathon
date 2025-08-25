//* Login page
import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import BASE_URL from '../global variables/globalVariable';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import {
  Paper,
  Avatar,
  FormControlLabel,
  Checkbox,
  Link,
  Select,
  MenuItem,
  InputLabel,
  Container,
  CssBaseline,
  ThemeProvider,
  createTheme,
} from '@mui/material';
import { isInvalidEmail } from './helperFunctions';
import { useNavigate } from "react-router-dom";
import SnackBarComponent from './SnackBarComponent';
import { Visibility, VisibilityOff } from "@mui/icons-material";
 


const defaultTheme = createTheme({
  palette: {
    primary: {
      main: '#1C0063', // Change the primary color
    },
    secondary: {
      main: '#4caf50', // Change the secondary color
    },
    text: {
      primary: '#000000', // Change the primary text color
      secondary: '#000000', // Change the secondary text color
    },
  },
});
 
const MergedLogin = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [open, setOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [type,setType] = useState('');

 
  const [errors, setErrors] = useState({});
 
 const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (name === 'email' && !isInvalidEmail(value.trim())) {
      setErrors({ ...errors, email: '' });
    }
    if (name === 'password' && value.length >= 8) {
      setErrors({ ...errors, password: '' });
    }
  };
 
  const validateInputs = () => {
    const errors = {};
    if (isInvalidEmail(formData.email.trim())) {
      errors.email = 'Email is in wrong format';
    }
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    }
    if (!formData.password.trim()) {
      errors.password = 'Password is required';
    } 
    return errors;
  };

  const HandleAction = async () => {
    const validationErrors = validateInputs();

    if (Object.keys(validationErrors).length === 0) {
      try {
        const response = await axios.post(`${BASE_URL}/login`, {
          email: formData.email,
          password: formData.password,
        });
        const responseData = response.data;

        if (responseData.message === "Login Successfull!") {
          setOpen(true);
        setErrorMessage("Login Successful");
        setType("success")
          redirectToNextPage(responseData,navigate);
        } else {
          console.error('Error during login:', responseData);
        }

      } catch (error) {
        console.error('Error during login:', error);
        setOpen(true);
        setErrorMessage(error.response.data);
        setType("error")
        
      }
    } else {
      setErrors(validationErrors);
    }
  };


  const redirectToNextPage = (responseData,navigate) => {
    const userId = responseData.user.userId;
    const role = responseData.user.role;
    const userName = responseData.user.fullName;
    const userEmail = responseData.user.email;
    const userToken = responseData.token;

    sessionStorage.setItem("userId", userId);
    sessionStorage.setItem("role", role);
    sessionStorage.setItem("userName", userName);
    sessionStorage.setItem("userEmail", userEmail);
    sessionStorage.setItem("token", userToken);
    
    switch (role) {
      case "Participant":
        {
          const delayedNavigation = () => {
            setTimeout(() => {
              navigate("/IdeaSubmission");
            }, 1000); 
          };
        
          delayedNavigation();
          break;
        }
        
      case "Panelist":
        {
          const delayedNavigation = () => {
            setTimeout(() => {
              navigate("/PanelistDashboard");
            }, 1000); 
          };
        
          delayedNavigation();
        
        break;
      }
        
      case "Judge":
        {
          const delayedNavigation = () => {
            setTimeout(() => {
              navigate("/JudgeDashboard");
            }, 1000); 
          };
        
          delayedNavigation();
        
        break;
        }
      case "Administrator":
        {
          const delayedNavigation = () => {
            setTimeout(() => {
              navigate("/Deadlines");
            }, 1000); 
          };
        
          delayedNavigation();
        
        break;
        }
      // Add cases for other roles if needed
      default:
        console.error('Invalid');
    }
  };
 
  useEffect(() => {

    document.body.classList.add('login-page');
    return () => {
      document.body.classList.remove('login-page');
    };
  }, []);

  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };
 
  return (
    <ThemeProvider theme={defaultTheme}>
      <SnackBarComponent message={errorMessage} open={open} setOpen={setOpen} type={type} />
      <Grid container component="main" sx={{ height: '100vh' }}>
        <CssBaseline />
        <Grid
          item
          xs={false}
          sm={4}
          md={7}
          sx={{
            display: 'flex', // Add this line
            justifyContent: 'flex-end', // Add this line
            backgroundImage: 'url(/loginbg2.jpg)',
            backgroundRepeat: 'no-repeat',
            backgroundColor: (t) =>
              t.palette.mode === 'light' ? t.palette.grey[50] : t.palette.grey[900],
            backgroundSize: 'cover',
            position:'relative'
          }}
        />
        <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
          <Box
            sx={{
              my: 8,
              mx: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Avatar sx={{ m: 1, bgcolor: 'primary.main' }}>
              <LockOutlinedIcon />
            </Avatar>
            <Typography component="h1" variant="h5">
              Login
            </Typography>
 
            <form style={{ width: '100%', marginTop: '1em' }}>
 
              <TextField
                margin="normal"
                required
                fullWidth
                id="Email"
                label="Email"
                name="email"
                autoComplete="email"
                autoFocus
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                id="password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
                InputProps={{
                  endAdornment: (
                    <Button onClick={handleTogglePasswordVisibility}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </Button>
                  ),
                }}
              />
 
              {/* <FormControlLabel
                control={<Checkbox value="remember" color="primary" />}
                label="Remember me"
              /> */}
              <Button
                type="button"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
                onClick={HandleAction}
              >
                Login
              </Button>
              <Grid container>
                 <Grid item xs>
                  <Link href="/ForgotPassword" variant="body2">
                    Forgot password?
                  </Link>
                </Grid> 
                <Grid item>
                  <Link component={RouterLink} to="/Signup" variant="body2">
                    {"Don't have an account? Sign Up"}
                  </Link>
                </Grid>
              </Grid>
            </form>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
};
 
export default MergedLogin;