import React, { useState, useEffect } from 'react';
import axios from "axios";
import BASE_URL from '../global variables/globalVariable';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Button,
  CssBaseline,
  TextField,
  Grid,
  Box,
  Typography,
  Container,
  createTheme,
  ThemeProvider,
  Select,
  MenuItem,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import SnackBarComponent from './SnackBarComponent';
import { Visibility, VisibilityOff } from "@mui/icons-material";
import ModalComponent from './ModalComponent';


const defaultTheme = createTheme({
  palette: {
    primary: {
      main: "#1C0063", // Change the primary color
    },
    secondary: {
      main: "#4caf50", // Change the secondary color
    },
    text: {
      primary: "#000000", // Change the primary text color
      secondary: "#000000", // Change the secondary text color
    },
    typography: {
      fontSize: 12, // Set the default font size
    },
  },
});

const SignUp = ({ onSignup }) => {
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [incedoID, setIncedoID] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword,setConfirmPassword] = React.useState('');
  // const [Role, setRole] = React.useState('Participant');
  // const [selectedDomain, setSelectedDomain] = React.useState('');
  const [errors, setErrors] = React.useState({});
  const [isTouched, setIsTouched] = React.useState({});
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [type,setType] = useState('');
  const [openModal, setOpenModal] = useState(false);

  React.useEffect(() => {
    setErrors(validateInputs())
  })

  const validateInputs = () => {
    const errors = {};
    if (!firstName.trim()) {
      errors.firstName = "First Name is required";
    }
    // else if (firstName.length === 1) {
    //     errors.firstName = "First Name must be longer than one character";
    // }
    else if (!isNaN(firstName)) {
      errors.firstName =("First Name cannot be a number");
  }
  else if (!/^[a-zA-Z]+$/.test(firstName)) {
    errors.firstName=("First Name can only contain letters");
}
    if (!lastName.trim()) {
      errors.lastName = "Last Name is required";
    }
    else if (!isNaN(lastName)) {
      errors.lastName =("Last Name cannot be a number");
  }
  else if (!/^[a-zA-Z]+$/.test(lastName)) {
    errors.lastName=("Last Name can only contain letters");
}
    if (!email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Invalid email format";
    }
    if(!incedoID.trim()) {
      errors.incedoID = "Incedo ID is required"
    }
    if(incedoID.length != 0 && incedoID.length != 6){
      errors.incedoID = "Incedo ID should be 6 digits long"

    }
    if (!password.trim()) {
      errors.password = "Password is required";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    } else if (
      !/(?=.*[A-Z])(?=.*[!@#$&*()\\\-_+={}[\]:;"'<>,.?/])/.test(password)
    ) {
      errors.password =
        "Password must include at least one capital letter and one special character";
    }
    if(password!=confirmPassword){
      errors.confirmPassword = "Passwords are not matching"
    }

    // if (Role === "Panelist" && !selectedDomain.trim()) {
    //   errors.selectedDomain = "Domain is required for Panelists";
    // }
    return errors;
  };
  const handleInputChange = (field, value) => {

    setErrors(validateInputs())
    switch (field) {
      case 'firstName':
        setFirstName(value);
        setIsTouched({...isTouched,'firstName':true})
        break;
      case 'lastName':
        setLastName(value);
        setIsTouched({...isTouched,'lastName':true})
        break;
      case 'email':
        setEmail(value);
        setIsTouched({...isTouched,'email':true})
        break;
      case 'incedoID':
        const regex = /^[+-]+|[+-]+$/g;
        const num = Math.abs(parseInt(value? value: 0))
        const val = num.toString().replace(regex, '');
        setIncedoID(val? val.toString():"");
        setIsTouched({...isTouched,'incedoID':true})
        break;
      case 'password':
        setPassword(value);
        setIsTouched({...isTouched,'password':true})
        break;
      case 'confirmPassword':
        setConfirmPassword(value);
        setIsTouched({...isTouched,'confirmPassword':true})
        break;
      // case 'Role':
      //   setRole(value);
      //   setIsTouched({...isTouched,'Role':true})
      //   break;
      // case 'selectedDomain':
      //   setSelectedDomain(value);
      //   setIsTouched({...isTouched,'selectedDomain':true})
      //   break;
      default:
        break;
    }
  };
  const navigate = useNavigate();

  const handleSignup = async (event) => {
    event.preventDefault();
    const validationErrors = validateInputs();
    if (Object.keys(validationErrors).length === 0) {
      try {
        // Replace the URL with your Postman mock API endpoint for user registration
        const response = await axios.post(`${BASE_URL}/signup`, {
          fullName: `${firstName} ${lastName}`,
          email,
          password,
          role: "Participant",
          incedoID
          // domain: Role != "Panelist" ? null : selectedDomain,
        });
        setOpen(true);
        setMessage("Signup Successful");
        setType("success")
        const delayedNavigation = () => {
          setTimeout(() => {
            navigate("/login"); 
          }, 3000); 
        };
      
        delayedNavigation();
        //navigate("/login");
        // For simplicity, assuming the API returns the newly created user
        // const newUser = response.data;
        // onSignup(newUser);
      } catch (error) {
        if(error.response.status === 403){
          setOpenModal(true)
          setMessage([error.response.data])
  
          const delayedNavigation = () => {
            setTimeout(() => {
              navigate("/");
            }, 5000); 
          }
            delayedNavigation()
        }
        else{
          const errors = {};
          errors.email = error.response.data;
          setErrors(errors)
          setOpen(true);
          setMessage(error.response.data);
          setType("error")
        }
      }
    } else {
      setErrors(validationErrors);
    }
  };

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const handleToggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prevShowConfirmPassword) => !prevShowConfirmPassword);
  };


  return (
    <ThemeProvider theme={defaultTheme}>
      <SnackBarComponent message={message} open={open} setOpen={setOpen} type={type} />
      <ModalComponent message={message} open={openModal} setOpen={setOpenModal} />

      <Grid container component="main" sx={{ height: "100vh" }}>
        <CssBaseline />
        <Grid
          item
          xs={false}
          sm={4}
          md={7}
          sx={{
            backgroundImage: "url(/loginbg2.jpg)",
            backgroundRepeat: "no-repeat",
            backgroundColor: (t) =>
              t.palette.mode === "light"
                ? t.palette.grey[50]
                : t.palette.grey[900],
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "relative",
          }}
        />
        <Grid item xs={12} sm={8} md={5} component={Container} maxWidth="xs" style={{marginTop:'-30px'}}>
          <CssBaseline />
          <Box
            sx={{
              marginTop: 8,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Avatar sx={{ m: 1, bgcolor: "primary.main" }}>
              <LockOutlinedIcon />
            </Avatar>
            <Typography component="h2" variant="h5">
              Sign up
            </Typography>
            <Box
              component="form"
              noValidate
              onSubmit={handleSignup}
              sx={{ mt: 3 }}
            >
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    autoComplete="given-name"
                    name="firstName"
                    required
                    fullWidth
                    id="firstName"
                    label="First Name"
                    autoFocus
                    value={firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    error={!!errors.firstName && isTouched.firstName}
                    helperText={isTouched.firstName ? errors.firstName : ""}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    fullWidth
                    id="lastName"
                    label="Last Name"
                    name="lastName"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    error={!!errors.lastName && isTouched.lastName}
                    helperText={isTouched.lastName ? errors.lastName : ""}
                   
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    id="email"
                    label="Email Address"
                    name="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    error={!!errors.email && isTouched.email} // Check for errors in both validation and email format
                    helperText={isTouched.email ? errors.email : ""}
                   
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    id="incedoID"
                    label="Incedo ID"
                    name="incedoID"
                    type="number"
                    value={incedoID}
                    InputProps={{
                      inputProps: { min: 0 }
                    }}
                    onChange={(e) => handleInputChange('incedoID', e.target.value)}
                    error={!!errors.incedoID && isTouched.incedoID} 
                    helperText={isTouched.incedoID ? errors.incedoID : ""}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    name="password"
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    id="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    error={!!errors.password && isTouched.password} // Check for errors in both validation and password format
                    helperText={isTouched.password ? errors.password : ""}
                    InputProps={{
                      endAdornment: (
                        <Button onClick={handleTogglePasswordVisibility}>
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </Button>
                      ),
                    }}
        
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    name="password"
                    label="Confirm Password"
                    type={showConfirmPassword ? "text" : "password"}
                    id="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    error={!!errors.confirmPassword && isTouched.confirmPassword} // Check for errors in both validation and password format
                    helperText={isTouched.confirmPassword ? errors.confirmPassword : ""}
                    InputProps={{
                      endAdornment: (
                        <Button onClick={handleToggleConfirmPasswordVisibility}>
                          {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                        </Button>
                      ),
                    }}
                  />
                </Grid>

                {/* <Grid item xs={12}>
                   <Select
                      value={Role}
                      onChange={(e) => handleInputChange('Role', e.target.value)}
                      variant="outlined"
                      displayEmpty
                      fullWidth
                      style={{ margin: '10px 0' }}
                      error={!!errors.Role && isTouched.Role}
                      helperText={isTouched.Role ? errors.Role : ""}
                    >
                    <MenuItem value="" disabled>
                      Select Role
                    </MenuItem>
                    <MenuItem value="Participant">Participant</MenuItem>
                    <MenuItem value="Panelist">Panelist</MenuItem>
                    <MenuItem value="Judge">Judge</MenuItem>
                  </Select>
                </Grid>
                {Role === "Panelist" && (
                  <Grid item xs={12}>
                    <label>Select Domain</label>
                    <Select
                      value={selectedDomain}
                      onChange={(e) => handleInputChange('selectedDomain', e.target.value)}
                      variant="outlined"
                      displayEmpty
                      fullWidth
                      style={{ margin: "10px 0" }}
                      error={!!errors.selectedDomain}
                      helperText={errors.selectedDomain}
                    >
                      <MenuItem value="" disabled>
                      </MenuItem>
                      <MenuItem value="Web Development">
                        Web Development
                      </MenuItem>
                      <MenuItem value="App Development">App Development</MenuItem>
                      <MenuItem value="Machine Learning">Machine Learning</MenuItem>
                      <MenuItem value="Cyber Security">Cyber Security</MenuItem>
                    </Select>
                  </Grid>
                )} */}
              </Grid>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
                disabled={Object.keys(errors).length }
              >
                Sign Up
              </Button>
              <Grid container justifyContent="flex-end">
                <Grid item>
                  <Link to="/Login" variant="body2">
                    Already have an account? Sign in
                  </Link>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
};

export default SignUp;

