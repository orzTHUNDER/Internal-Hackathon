import React, { useState, useEffect } from 'react';
import Navbar from './NavBar';
import {
  Avatar,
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
  FormControl,
  InputLabel,
  Alert,
  Button
} from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useNavigate } from "react-router-dom";
import TeamBox from './Teambox';
import Footer from './Footer';
import axios from 'axios';
import BASE_URL from '../global variables/globalVariable';
import "../styles/PanelistDashboard.css"
import ModalComponent from './ModalComponent';
import SnackBarComponent from './SnackBarComponent';
import { DataGrid } from '@mui/x-data-grid';
// const TEAM_DETAILS = [
//   { teamName: "Team 1", idea: "E-commerce Website", domain: "Web Dev", description: "hello" },
//   { teamName: "Team 2", idea: "Covid Detection", domain: "Machine Learning", description: "" },
//   { teamName: "Team 3", idea: "Weather App", domain: "App Dev", description: "" }
// ];


const theme=createTheme({
  palette: {
    primary: {
      main: '#000000', // Change the primary color
    },
    secondary: {
      main: '#000029', // Change the secondary color
    },
    text: {
      primary: '#000000', // Change the primary text color
      secondary: '#000000', // Change the secondary text color
    },
  },
  typography: {
      fontFamily: 'Roboto', // Specify your desired font family here
      fontSize: 16
    // fontFamily: [
    //   '"Times New Roman"',
    //   '-apple-system',
    //   'BlinkMacSystemFont',
    //   '"Segoe UI"',
    //   'Roboto',
    //   '"Helvetica Neue"',
    //   'Arial',
    //   'sans-serif',
    //   '"Apple Color Emoji"',
    //   '"Segoe UI Emoji"',
    //   '"Segoe UI Symbol"',
    // ].join(','),
    // fontSize: '16px'
  },
});

const handleButtonClick  = (param) => {
  console.log(param)
}
const columns = [
  { field: 'teamName', headerName: 'Team Name', width: 200 },
  { field: 'ideaName', headerName: 'Idea Name', width: 200 },
  { field: 'domain', headerName: 'Domain', width: 200},
  { field: 'ideaDescription', headerName: 'Idea Description', width: 200 },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 150,
    renderCell: (params) => (
      <Button variant="contained" color="primary" onClick={() => handleButtonClick(params.row)}>
        Action
      </Button>
    ),
  },
];

const PanelistDashboard = () => {
  const [selectedTeam, setSelectedTeam] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('');
  const [isTeamBoxHovered, setIsTeamBoxHovered] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [message,setMessage] = useState([]);
  const [openSnackBar, setOpenSnackBar] = useState(false);
  const [type,setType] = useState('');


  const navigate = useNavigate();
  useEffect(() => {
    if (sessionStorage.getItem("role") != "Panelist") {
      navigate("/");
    }
  }, []);

  const handleTeamBoxHover = () => {
    setIsTeamBoxHovered(true);
  };

  const handleTeamBoxLeave = () => {
    setIsTeamBoxHovered(false);
  };

  const handleDomainChange = (event) => {
    setSelectedDomain(event.target.value);
  };

  const handleTeamChange = (event) => {
    setSelectedTeam(event.target.value);
  };

  // let filteredTeams;
  // if (selectedDomain) {
  //   filteredTeams = TEAM_DETAILS.filter((team) => team.domain === selectedDomain);
  // } else {
  //   filteredTeams = TEAM_DETAILS;
  // }
  const [teamData, setTeamData] = useState([]); // State to store fetched team data
  console.log(teamData)
 // console.log(teamData.idea)
 // console.log(teamData.description)

    // Function to fetch data from API
    const fetchTeamDetails = async () => {
      const token = sessionStorage.getItem("token");
      try {
        // Make API call to fetch team data
        const userId = sessionStorage.getItem("userId");
        const response = await axios.get(
          `${BASE_URL}/panel/${userId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const Data = response.data.idea.map((value)=>{
          return {...value,"id":value.ideaId}
          })        
        setTeamData(Data); // Update state with fetched team data
        console.log(response.data)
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
        else {
        console.error("Error fetching data:", error);
        setOpenSnackBar(true);
        setMessage(error.response.data);
        setType("error")
        }
      }
    };
  const [teamName, setTeamName] = useState([]);
  useEffect(() => {
   fetchTeamDetails(); 
 }, []);
  

  return (
    <ThemeProvider theme={theme}>
      <ModalComponent message={message} open={openModal} setOpen={setOpenModal} />
      <SnackBarComponent message={message} open={openSnackBar} setOpen={setOpenSnackBar} type={type} />
      <div className='panelist-page' style={{minHeight:'61.8vh'}}>
        <div className="navbar">
        <Navbar />
        </div>
          <Container maxWidth="xl" className='BelowNav'>
          {teamData.length === 0 && 
                  <Alert severity="success">Great work {sessionStorage.getItem("userName")}! All ideas have been reviewed.</Alert>
                  }
            <div className='profile-quote'>
            <div className='profile-panelist' >
              <Box textAlign="left" mt={2} className="BoxbelowNav" px={4}>
                <AccountCircleIcon style={{ fontSize: 100, color: '#000029' /* Set the color based on background */ }} className='icon1'>account_circle</AccountCircleIcon>
                <Typography variant="subtitle1" color="primary.main" fontSize={'20px'} className='greeting' sx={{fontWeight:"bold"}}
                >Welcome {sessionStorage.getItem('userName')}</Typography>
              </Box>
            </div>
              <div className='quote'>
                <p >"Unleashing innovation, one code at a time; 
                  <br />transforming ideas into solutions, 
                  <br />bridging the future through relentless collaboration."</p>
              </div>
            
            </div>
            

            
            <Grid container spacing={0} className='gridbox'>

              {/* <div className='ideas-and-filter-time'> */}
                {/* Dropdown section */}
                {/* <div className='leftgrid'> */}
                  {/* <Grid item xs={2}> */}
                    {/* <Box border={1} p={3} mb={3} className='gridleft' minHeight="200px">
                      <FormControl fullWidth style={{ marginBottom: '30px' }}>
                        <InputLabel htmlFor="team-dropdown">Teams</InputLabel>
                        <Select
                          value={selectedTeam}
                          onChange={handleTeamChange}
                          label="Teams"
                          inputProps={{
                            name: 'team',
                            id: 'team-dropdown',
                          }}
                        >
                          <MenuItem value="Team 1">Team 1</MenuItem>
                          <MenuItem value="Team 2">Team 2</MenuItem>
                          <MenuItem value="Team 3">Team 3</MenuItem>
                        </Select>
                      </FormControl>

                      <FormControl fullWidth>
                        <InputLabel htmlFor="domain-dropdown">Domains</InputLabel>
                        <Select
                          value={selectedDomain}
                          onChange={handleDomainChange}
                          label="Domains"
                          inputProps={{
                            name: 'domain',
                            id: 'domain-dropdown',
                          }}
                        >
                          <MenuItem value="Web Dev">Web Dev</MenuItem>
                          <MenuItem value="Machine Learning">Machine Learning</MenuItem>
                          <MenuItem value="App Dev">App Dev</MenuItem>
                        </Select>
                      </FormControl>
                    </Box> */}
                  {/* </Grid> */}
                {/* </div> */}
                
                {/* <div style={{ height: teamData.length === 0 ? 170 : 'auto', width: '100%' }}>
            <DataGrid
              rows={teamData}
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: { page: 0, pageSize: 5 },
                },
              }}
              pageSizeOptions={[5, 10]}
              checkboxSelection
              // onRowSelectionModelChange={handleSelectionChange}
              // selectionModel={selectedRows}
            />
            </div> */}

                <div className='ideas-list'>
                  <Grid item xs={8} className='teams-ideas'>
                    {teamData.map((team, index) => (
                    <TeamBox
                      fetchTeamDetails={fetchTeamDetails}
                      key={index}
                      teamName={team.teamName}
                      ideaTitle={team.ideaName}
                      domain={team.domain}
                      ideaDescription={team.ideaDescription}
                      ideaId={team.ideaId}
                      setOpenSnackBar={setOpenSnackBar}
                      setType={setType}
                      message={message}
                      setMessage={setMessage}

                    />
                    ))}
                  </Grid>

                </div>
                
                {/* <div className='rightgrid'> */}
                   {/* Third column - Add your content here */}
                  {/* <Grid item xs={2} style={{ paddingLeft: '55px' }}>
                  <Box border={1} p={3} mb={3} className='gridright' minHeight="200px">
                  <TextField label="Start Time" fullWidth margin="normal" />
              <TextField label="End Time" fullWidth margin="normal" />
              <TextField label="Time Remaining" fullWidth margin="normal" />
                  </Box>
                  </Grid> */}
                {/* </div> */}
                
                {/* </div> */}
              </Grid>
            
          </Container>
      </div>
      {/* <Footer ></Footer> */}
    </ThemeProvider>
    
  );
};

export default PanelistDashboard;
