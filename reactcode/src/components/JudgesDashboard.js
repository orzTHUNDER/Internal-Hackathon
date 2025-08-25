import React, { useState, useEffect } from "react";
import Navbar from "./NavBar";
import { Link } from "react-router-dom";
import BASE_URL from "../global variables/globalVariable";
import "../styles/JudgeDashboard.css";
import {
  Avatar,
  Button,
  CssBaseline,
  TextField,
  FormControlLabel,
  Checkbox,
  Grid,
  Box,
  Typography,
  Container,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import JDTeamBox from "./JDTeambox";
// import backgroundImage from "../assets/download2.png";
import { Pix } from "@mui/icons-material";
import axios from "axios";
import Footer from "./Footer";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import ModalComponent from "./ModalComponent";

const theme = createTheme({
  typography: {
    fontFamily: 'Roboto', // Specify your desired font family here
    fontSize: 16,
  },
});

// const TEAM_DETAILS = [
//   {
//     teamName: "Team 1",
//     idea: "E-commerce Website",
//     domain: "Web Dev",
//     description: "hello",
//   },
//   {
//     teamName: "Team 2",
//     idea: "Covid Detection",
//     domain: "Machine Learning",
//     description: "",
//   },
//   {
//     teamName: "Team 3",
//     idea: "Weather App",
//     domain: "App Dev",
//     description: "",
//   },
// ];

const JudgeDashboard = () => {
  const [selectedTeam, setSelectedTeam] = useState(""); // Define selectedTeam state
  const [selectedDomain, setSelectedDomain] = useState(""); // Define selectedDomain state
  const [isTeamBoxHovered, setIsTeamBoxHovered] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [message,setMessage] = useState([]);

  const navigate = useNavigate();
  useEffect(() => {
    // if (sessionStorage.getItem("role") != "Judge") {
    //   navigate("/");
    // }
  }, []);

  const handleTeamBoxHover = () => {
    setIsTeamBoxHovered(true);
  };

  const handleTeamBoxLeave = () => {
    setIsTeamBoxHovered(false);
  };
  const handleLogout = () => {
    console.log("Accepted or rejected");
  };

  const handleDomainChange = (event) => {
    setSelectedDomain(event.target.value);
  };

  const handleTeamChange = (event) => {
    setSelectedTeam(event.target.value);
  };

  const [teamData, setTeamData] = useState([]); // State to store fetched team data

  const [teamName, setTeamName] = useState([]);
  useEffect(() => {
    // Function to fetch data from API
    const fetchTeamDetails = async () => {
      const token = sessionStorage.getItem("token");
      try {
        // Make API call to fetch team data
        const userId = sessionStorage.getItem("userId");
        const response = await axios.get(
          `${BASE_URL}/judgeDashboard/${userId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setTeamData(response.data); // Update state with fetched team data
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
        console.error("Error fetching data:", error);
        }
      }
    };

    fetchTeamDetails();
  }, []);

  let filteredTeams;
  if (selectedDomain) {
    filteredTeams = teamData.filter((team) => team.domain === selectedDomain);
  } else {
    filteredTeams = teamData;
  }

  return (
    <ThemeProvider  theme={theme}>
      <ModalComponent message={message} open={openModal} setOpen={setOpenModal} />
      <div className="judge-dashboard" style={{minHeight:"61.8vh"}}>
        <div className="navbar">
          <Navbar />
        </div>
        <Container maxWidth="xl" className="BelowNav">
        {teamData.length === 0 && 
                  <Alert severity="success">Great work {sessionStorage.getItem("userName")}! All ideas have been reviewed.</Alert>
                  }
          {/* Other content in your component */}
          <div className="profile-quote">
            <div className="profile-judge">
              <Box textAlign="left" mt={2} className="BoxbelowNav" px={4}>
                <AccountCircleIcon
                  style={{ fontSize: 100, color: "#000029" }}
                  className="icon1"
                >
                  account_circle
                </AccountCircleIcon>
                <Typography
                  variant="subtitle1"
                  color="black"
                  fontSize={"20px"}
                  className="greeting"
                  sx={{ fontWeight: "bold" }}
                >
                  Welcome {sessionStorage.getItem("userName")}
                </Typography>
              </Box>
            </div>
            <div className="judge-quote">
              <p style={{ fontFamily: "Roboto" }}>
                "Unleashing innovation, one code at a time; <br />
                transforming ideas into solutions, <br />
                bridging the future through relentless collaboration."
              </p>
            </div>
          </div>

        <Grid container spacing={0} className="gridbox">
          <div className="gridContainer">
            {/* <div className="left-panel">
          <Grid item xs={2} className="left-section">
            <Box border={1} p={3} mb={3} className="domain-dropdown" minHeight="200px"> */}
              {/* <FormControl fullWidth style={{ marginBottom: "30px" }}>
                <InputLabel htmlFor="team-dropdown">Teams</InputLabel>
                <Select
                  value={selectedTeam}
                  onChange={handleTeamChange}
                  label="Teams"
                  inputProps={{
                    name: "team",
                    id: "team-dropdown",
                  }}
                >
                  <MenuItem value="Team 1">Team 1</MenuItem>
                  <MenuItem value="Team 2">Team 2</MenuItem>
                  <MenuItem value="Team 3">Team 3</MenuItem>
                </Select>
              </FormControl> */}


              {/* <FormControl fullWidth>
                <InputLabel htmlFor="domain-dropdown">Domains</InputLabel>
                <Select
                  value={selectedDomain}
                  onChange={handleDomainChange}
                  label="Domains"
                  inputProps={{
                    name: "domain",
                    id: "domain-dropdown",
                  }}
                >
                  <MenuItem value="Web Development">Web Development</MenuItem>
                  <MenuItem value="App Development">App Development</MenuItem>
                  <MenuItem value="Machine Learning">Machine Learning</MenuItem>
                  <MenuItem value="Cyber Security">Cyber Security</MenuItem>
                </Select>
              </FormControl> */}
            {/* </Box>
          </Grid>
          </div> */}
          <div className="ideas-judges">
          <Grid item xs={8}>
            {filteredTeams.map((team, index) => {
              return (
                <JDTeamBox
                  key={index}
                  teamName={team.teamName}
                  idea={team.ideaName}
                  domain={team.domain}
                  ideaId={team.ideaId}
                  style={{ width: "70%", fontFamily: "Times New Roman" }}
                />
              );
            })}
            {/* {<TeamBox teamName="Team A" idea="Awesome Idea 1" domain="Tech" className="topbox" />
            <TeamBox teamName="Team B" idea="Innovative Idea 2" domain="Health" />
            <TeamBox teamName="Team C" idea="Creative Idea 3" domain="Finance" /> } */}
                </Grid>
              </div>
              {/* Third column - Add your content here */}
              {/* <Grid item xs={2} style={{ paddingLeft: "55px" }}>
            <Box
              border={1}
              p={3}
              mb={3}
              className="gridright"
              minHeight="200px"
            >
              <TextField label="Start Time" fullWidth margin="normal" />
              <TextField label="End Time" fullWidth margin="normal" />
              <TextField label="Time Remaining" fullWidth margin="normal" />
            </Box>
          </Grid>*/}
            </div>
          </Grid>
        </Container>
      </div>

      {/* <Footer  ></Footer> */}
    </ThemeProvider>
  );
};

export default JudgeDashboard;
