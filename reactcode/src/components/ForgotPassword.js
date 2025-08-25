import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import BASE_URL from '../global variables/globalVariable';
import axios from 'axios';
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
  Snackbar,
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
 
const ForgotPassword = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarType, setSnackbarType] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = React.useState({});
  const [confirmPassword,setConfirmPassword] = React.useState('');


  const [isOTPSent,setIsOTPSent] = useState(false);
  const [isOTPValidated,setIsOTPValidated] = useState(false);
  // const [isPasswordChanged,setIsPasswordChanged] = useState(false);
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
    const navigate = useNavigate();
    
  React.useEffect(() => {
      setErrors(validateInputs())
    })

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  const handleOtpChange = (e) => {
    setOtp(e.target.value);
  };
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };
  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
  };
  const handleSubmit = () => {
    if(isOTPSent && isOTPValidated){
        handleChangePassword()
    }
    else if(isOTPSent){
        handleValidateOTP()
    }
    else{
        handleSendOTP()
    }
  }
  const handleSendOTP = async () => {
    try {
      const response = await axios.put(`${BASE_URL}/forgotPassword/${email}`);
      // to change setMessages into setSnackbarMessage
      //setMessage(response.data.message);
 
      setOpenSnackbar(true);
      setSnackbarMessage('OTP sent successfully');
      setSnackbarType('success');
      setIsOTPSent(true)

    } catch (error) {
      console.log(error)
      setOpenSnackbar(true);
      setSnackbarMessage(error.response.data);
      setSnackbarType('error');
    }
  };

  const handleValidateOTP = async () => {
    try {
      const response = await axios.put(`${BASE_URL}/${email}/${otp}`);
      setMessage(response.data.message);
      setIsOTPValidated(true)
      setOpenSnackbar(true);
      setSnackbarMessage('OTP validated successfully');
      setSnackbarType('success');
    } catch (error) {
      setOpenSnackbar(true);
      setSnackbarMessage(error.response.data);
      setSnackbarType('error');
    }
  };

  const handleChangePassword = async () => {
    try {
      // const response = await axios.post('http://localhost:8080/changePassword', {
      //   email,
      //   password,
      // });
      const response = await axios.post(`${BASE_URL}/changePassword`, {
        email,
        password,
      });
     
      setMessage(response.data.message);
      setOpenSnackbar(true);
      setSnackbarMessage('Password changed successfully');
      setSnackbarType('success');
      setTimeout(() => {
        navigate('/Login');
      }, 3000);
    } catch (error) {
      setOpenSnackbar(true);
      setSnackbarMessage(error.response.data);
      setSnackbarType('error');
    }
  };
 
  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };
 
  const validateInputs = () => {
    const errors = {};
    if (isInvalidEmail(email.trim())) {
      errors.email = 'Email is in wrong format';
    }
    if (!email.trim()) {
      errors.email = 'Email is required';
    }
    if (isOTPSent  && !otp.trim()) {
      errors.otp = 'OTP is required';
    }
    if (isOTPSent && isOTPValidated && !password.trim()) {
      errors.password = 'Password is required';
    } 
    else if ( isOTPSent && isOTPValidated && password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    } else if ( isOTPSent && isOTPValidated &&
      !/(?=.*[A-Z])(?=.*[!@#$&*()\\\-_+={}[\]:;"'<>,.?/])/.test(password)
    ) {
      errors.password =
        "Password must include at least one capital letter and one special character";
    }
    if(isOTPSent && isOTPValidated && password!=confirmPassword){
      errors.confirmPassword = "Passwords are not matching"
    }
    return errors;
  };



  const handleTogglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };
  const handleToggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prevShowPassword) => !prevShowPassword);
  };
 
  return (
    <ThemeProvider theme={defaultTheme}>
      <SnackBarComponent message={snackbarMessage} open={openSnackbar} setOpen={setOpenSnackbar} type={snackbarType} />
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
              Forgot Password
            </Typography>
 
            <form style={{ width: '100%', marginTop: '1em' }}>
            


            </form>

            <Container component="main" maxWidth="xs">
      <div>

        <Typography variant="h6" style={{textAlign:"center"}}>
          {isOTPValidated && isOTPSent ? `Change password for ${email}`:
          (isOTPSent ? `Enter the OTP recieved in ${email}`:"Enter the mail to send OTP")}
        </Typography>
        <form>
          <Grid container spacing={2}>
            { !isOTPSent &&
                <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                id="email"
                autoComplete="email"
                value={email}
                onChange={handleEmailChange}
                error={!!errors.email}
                helperText={ errors.email ? errors.email : ""}
              />
            </Grid>}

            { isOTPSent && !isOTPValidated &&
                <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="OTP"
                  id="otp"
                  name="otp"
                  autoComplete="otp"
                  value={otp}
                  onChange={handleOtpChange}
                  required
                  variant="outlined"
                  margin="normal"
                  error={!!errors.otp}
                  helperText={ errors.otp ? errors.otp : ""}
                />
                </Grid>
            }
            { isOTPValidated &&
                <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  id="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={handlePasswordChange}
                  InputProps={{
                    endAdornment: (
                      <Button onClick={handleTogglePasswordVisibility}>
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </Button>
                    ),
                  }}
                error={!!errors.password}
                helperText={ errors.password ? errors.password : ""}
                />
              </Grid>
            }

{ isOTPValidated &&
                <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Confirm password"
                  name="password"
                  type={showConfirmPassword ? "text" : "password"}
                  id="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  InputProps={{
                    endAdornment: (
                      <Button onClick={handleToggleConfirmPasswordVisibility}>
                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                      </Button>
                    ),
                  }}
                error={!!errors.confirmPassword}
                helperText={ errors.confirmPassword ? errors.confirmPassword : ""}
                />
              </Grid>
            }


            </Grid>
            <br></br>
            <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={Object.keys(errors).length }
          >
            Submit
          </Button>
            </form>
           
      {message && <Typography>{message}</Typography>}
      {/* <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message={snackbarMessage}
        severity={snackbarType}
      /> */}
    </div>
    </Container>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
};
 
export default ForgotPassword;
