import React, { useState, useEffect } from 'react';
import BASE_URL from '../global variables/globalVariable';
import axios from "axios";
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
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          fontFamily: 'Roboto',
        },
      },
    },
    // MuiInputBase: {
    //     styleOverrides: {
    //       input: {
    //         height: '20px' // Set the height of input fields
    //       }
    //     }
    //   }
  },
});

const Apply = ({ onApply }) => {
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [incedoID, setIncedoID] = React.useState('');
  const [Role, setRole] = React.useState('');
  const [selectedDomain, setSelectedDomain] = React.useState('');
  const [experience, setExperience] = React.useState('');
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
    if (!lastName.trim()) {
      errors.lastName = "Last Name is required";
    }
    if (!email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Invalid email format";
    }
    if (!Role.trim()) {
        errors.Role = "Role is required";
    }
    if (!selectedDomain.trim()) {
      errors.selectedDomain = "Domain is required";
    }
    if (!experience.trim()) {
        errors.experience = "Experience is required";
    }
    if(!incedoID.trim()) {
      errors.incedoID = "Incedo ID is required"
    }
    if(incedoID.length != 0 && incedoID.length != 6){
      errors.incedoID = "Incedo ID should be 6 digits long"

    }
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
      case 'Role':
        setRole(value);
        setIsTouched({...isTouched,'Role':true})
        break;
      case 'selectedDomain':
        setSelectedDomain(value);
        setIsTouched({...isTouched,'selectedDomain':true})
        break;
      case 'experience':
        setExperience(value);
        setIsTouched({...isTouched,'experience':true})
        break;
      default:
        break;
    }
  };

  const navigate = useNavigate();

  const handleApply = async (event) => {
    event.preventDefault();
    const validationErrors = validateInputs();
    if (Object.keys(validationErrors).length === 0) {
      try {
        // Replace the URL with your Postman mock API endpoint for user registration
        const response = await axios.post(`${BASE_URL}/apply`, {
          fullName: `${firstName} ${lastName}`,
          email,
          role: Role,
          domain: selectedDomain,
          incedoID,
          experience,
        });
        setOpen(true);
        setMessage("Application Submitted! Please wait until it is processed.");
        setType("success")
        const delayedNavigation = () => {
          setTimeout(() => {
            navigate("/login"); 
          }, 3000); 
        };
      
        delayedNavigation();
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
        <Grid item xs={12} sm={8} md={5} component={Container} maxWidth="xs">
          <CssBaseline />
          <Box
            sx={{
              marginTop: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* <Avatar sx={{ m: 1, bgcolor: "primary.main" }}>
              <LockOutlinedIcon />
            </Avatar> */}
            <Typography component="h2" variant="h5">
              Apply Now as a Judge or a Panelist!
            </Typography>
            <Box
              component="form"
              noValidate
              onSubmit={handleApply}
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
                    error={!!errors.email && isTouched.email} 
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
                    InputProps={{
                      inputProps: { min: 0 }
                    }}
                    value={incedoID}
                    onChange={(e) => handleInputChange('incedoID', e.target.value)}
                    error={!!errors.incedoID && isTouched.incedoID} 
                    helperText={isTouched.incedoID ? errors.incedoID : ""}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Select
                    value={Role}
                    required
                    onChange={(e) => handleInputChange('Role', e.target.value)}
                    variant="outlined"
                    displayEmpty
                    fullWidth
                    // style={{ margin: '10px 0' }}
                    error={!!errors.Role && isTouched.Role}
                    helperText={isTouched.Role ? errors.Role : ""}
                  >
                    <MenuItem value="" disabled>Select Role*</MenuItem>
                    <MenuItem value="Panelist">Panelist</MenuItem>
                    <MenuItem value="Judge">Judge</MenuItem>
                  </Select>
                </Grid>
                <Grid item xs={12}>
                  <Select
                    value={experience}
                    required
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                    variant="outlined"
                    displayEmpty
                    fullWidth
                    // style={{ margin: "10px 0" }}
                    error={!!errors.experience && isTouched.experience}
                    helperText={isTouched.experience ? errors.experience : ""}
                  >
                    <MenuItem value="" disabled>Select Experience*</MenuItem>
                    <MenuItem value="< 1 year">less than 1 year</MenuItem>
                    <MenuItem value="1-3 years">1-3 years</MenuItem>
                    <MenuItem value="3-5 years">3-5 years</MenuItem>
                    <MenuItem value="5-10 years">5-10 years</MenuItem>
                    <MenuItem value="10-20 years">10-20 years</MenuItem>
                    <MenuItem value="20+ years">20+ years</MenuItem>
                  </Select>
                </Grid>
                <Grid item xs={12}>
                  <Select
                    value={selectedDomain}
                    required
                    onChange={(e) => handleInputChange('selectedDomain', e.target.value)}
                    variant="outlined"
                    displayEmpty
                    fullWidth
                    // style={{ margin: "10px 0" }}
                    error={!!errors.selectedDomain && isTouched.selectedDomain}
                    helperText={isTouched.selectedDomain ? errors.selectedDomain : ""}
                  >
                    <MenuItem value="" disabled>Select Domain*</MenuItem>
                    <MenuItem value="Web Development">Web Development</MenuItem>
                    <MenuItem value="App Development">App Development</MenuItem>
                    <MenuItem value="Machine Learning">Machine Learning</MenuItem>
                    <MenuItem value="Cyber Security">Cyber Security</MenuItem>
                  </Select>
                </Grid>
                
            </Grid>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
                disabled={Object.keys(errors).length }
              >
                Apply
              </Button>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
};

export default Apply;