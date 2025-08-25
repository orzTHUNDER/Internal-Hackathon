import React, { useEffect, useState } from 'react';
import { TextField, Button, Typography, Container, MenuItem, Select,Grid, Tabs, Tab, AppBar } from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Footer from './Footer';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import Tooltip from '@mui/material/Tooltip';
import Drawer from '@mui/material/Drawer';
import Toolbar from '@mui/material/Toolbar';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import { styled } from '@mui/system';
import axios from 'axios';
import BASE_URL from '../global variables/globalVariable';
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';

import { isEmpty,isInvalidEmail, isValidUrl } from './helperFunctions';
import Navbar from './NavBar';
import { useNavigate } from 'react-router-dom';
import SnackBarListComponent from './SnackBarListComponent';
import { DomainInput, IdeaDescriptionInput, IdeaTitleInput, InformationComponent, SubmissionInput, TeamDetailsEmailInput, TeamDetailsInput } from './IdeaSubmissionComponents';
import ModalComponent from './ModalComponent';
const drawerWidth = 240;

const StyledAppBar = styled(AppBar)({
  backgroundColor: 'black', 
});




const IdeaSubmission = () => {
    const [ideaTitle, setIdeaTitle] = useState('');
    const [ideaDescription, setIdeaDescription] = useState('');
    const [domain, setDomain] = useState('');
    const [teamName, setTeamName] = useState('');
    const [isSubmitNotAllowed, setIsSubmitNotAllowed] = useState(false);
    const [isIdeaAccepted, setIsIdeaAccepted] = useState(false); // change to false once integrated.
    const [submissionStatus, setSubmissionStatus] = useState('Not Submitted');
    const [projectLink, setProjectLink] = useState(null);
    const [ideaId, setIdeaId] = useState('');
    const [isLeader, setIsLeader] = useState(true);
    const [isExistingUser, setIsExistingUser] = useState(false); // use put to send API details if this state is sent
    const [message,setMessage] = useState([]);
    const [openSnackBar, setOpenSnackBar] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    const [isSuccessMessage, setIsSuccessMessage] = useState(false);
    const [toolTipMessage, setToolTipMessage] = useState('');
    const [teamMembers, setTeamMembers] = useState([{ fullName: sessionStorage.getItem("userName"), email: sessionStorage.getItem("userEmail") }]); // State to store team members
    const [isDeadlineOver,setIsDeadlineOver] = useState(true); // change to false
    //const [isLoading, setIsLoading ] = useState(false); Include after loading img is ready
    
    //Run before rendering the page
    const navigate = useNavigate();
    useEffect(() => {
      if(sessionStorage.getItem("role")!="Participant"){
        navigate("/");
      }
      checkExistingUser();
    },[])


    const checkExistingUser = async() => {
      const leaderId = sessionStorage.getItem("userId"); // userId set in login.js
      // uncomment once API is ready in spring boot

      const token = sessionStorage.getItem("token");
      try {
        const response = await axios.get(`${BASE_URL}/userCheck/${leaderId}`, 
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
    
        const responseAns = response.data;
        // prefill based on api response , will have 3 cases
        // might also need to set a loading state, to ensure page loads only once the prefilled content is set.
        if(responseAns && (responseAns.isLeader === false || responseAns.isLeader === true)){ // For both isLeader conditions same states need to be set.So 1 if condn. enough.
          setIdeaTitle(responseAns.idea.ideaTitle)
          setDomain(responseAns.idea.domain)
          setIdeaDescription(responseAns.idea.ideaDescription)
          setTeamName(responseAns.idea.teamName)
          setIsLeader(responseAns.isLeader) 
          setSubmissionStatus(responseAns.status)
          setIsExistingUser(true)
          setIdeaId(responseAns.ideaId)
          setProjectLink(responseAns.projectLink)
          if(responseAns.status === "Accepted"){
            setIsIdeaAccepted(true)
          }
          setTeamMembers(responseAns.idea.members)
        }
        else {
          //Keep fields empty
        }
      } 
     catch (error) {
      // Render modal, since timeline expired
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
      //Render snackbar for generic errors.
      else{
      setOpenSnackBar(true);
      setMessage(error.response.data);
      setIsSuccessMessage(false);
      }
    }
  };

  useEffect(() => {
      const IdeaDesriptionWordCount = ideaDescription.trim().split(/\s+/).length;
      if(isEmpty(ideaTitle)
          || isEmpty(ideaDescription)
          || isEmpty(domain)
          || isEmpty(teamName)
        ){
        setIsSubmitNotAllowed(true)
        setToolTipMessage("Fill all required fields")
      }

      else if(teamMembers.some(
        (member) =>
          !member.fullName ||
          !member.email ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(member.email) 
      )) {
        setIsSubmitNotAllowed(true)
        setToolTipMessage("Fill all added team member details, ensure their email is in correct format")
      }
      else if(isIdeaAccepted && isValidUrl(projectLink)) {
        setIsSubmitNotAllowed(true)
        setToolTipMessage("Fill file submission link with valid URL")
      }
      else if (IdeaDesriptionWordCount < 20) {
        setIsSubmitNotAllowed(true)
        setToolTipMessage("Minimum idea description word count is 20")
      } 
      else if (IdeaDesriptionWordCount > 100) {
        setIsSubmitNotAllowed(true)
        setToolTipMessage("Maximum idea description word count is 100")
      }
      else{
        setIsSubmitNotAllowed(false)
        setToolTipMessage('')
      }
  })

  const handleSubmit = async (event) => {
    event.preventDefault();
    const token = sessionStorage.getItem("token");
    try {
      if(isExistingUser){
        const response = await axios.put(`${BASE_URL}/ideaSubmission`, {
        ideaTitle: ideaTitle,
        ideaDescription: ideaDescription,
        domain: domain,
        teamName:teamName,
        ideaId: ideaId,
        projectLink: projectLink,
        members:teamMembers,
        
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
      },
      });
  
      setOpenSnackBar(true);
      setMessage([response.data]);
      setIsSuccessMessage(true);
      }
      else{
        console.log("Token:", token);
      const response = await axios.post(`${BASE_URL}/ideaSubmission`, {
      
    
        ideaTitle: ideaTitle,
        ideaDescription: ideaDescription,
        domain: domain,
        teamName:teamName,
        members:teamMembers,
        
        
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
      },
      });
  
      checkExistingUser()
      setOpenSnackBar(true);
      setMessage([response.data]);
      setIsSuccessMessage(true);
    }
    } catch (error) {
      // Render modal, since timeline expired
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
      //Render snackbar for generic errors.
      else{
      setOpenSnackBar(true);
      setMessage(error.response.data);
      setIsSuccessMessage(false);
      }
    }
  };




  // Function to handle adding a new team member
  const addTeamMember = () => {
    if (teamMembers.length < 4) {
      const newTeamMembers = [...teamMembers, { fullName: '', email: '' }];
      setTeamMembers(newTeamMembers);
    }
  };

  // Function to handle removing a team member
  const removeTeamMember = (index) => {
    if (teamMembers.length === 1) return; // Prevent removing the last team member
    const newTeamMembers = [...teamMembers];
    newTeamMembers.splice(index, 1);
    setTeamMembers(newTeamMembers);
  };

  // Function to handle updating team member's name or email
  const handleTeamMemberChange = (value, index, field) => {
    const newTeamMembers = [...teamMembers];
    newTeamMembers[index][field] = value;
    setTeamMembers(newTeamMembers);
  };

  return (
    <div style={{backgroundColor:"aliceblue"}}>
      <div className="navbar">
      <Navbar />
      </div>
       {/* <StyledAppBar position="static">
         <Toolbar>
           <Typography >Code-Nexus</Typography>
          <Tabs value={0}>
            <Tab label="Idea Submission" />

          </Tabs>
        </Toolbar>
       </StyledAppBar> */}
       <br></br>
       <br></br>
       <br></br>
       <br></br>
       <SnackBarListComponent message={message} open={openSnackBar} setOpen={setOpenSnackBar} type={isSuccessMessage? "success" :"error"} />
       <ModalComponent message={message} open={openModal} setOpen={setOpenModal} />
       <Container>
       <InformationComponent submissionStatus={submissionStatus} isLeader={isLeader} />
       </Container>
       
             <br/>
             <br/>
        {/* Container starts, inside which i have added a grid - remove the 2 grids to get the Accordion centered BUT will have space to the left */}
        <Container style={{ maxWidth: 'calc(100% - 32px)', marginLeft: '8px', marginRight: '8px' }}>
          <Grid container spacing={2}>
          <Grid item xs={1} />
          <Grid item xs={10}>
            <Accordion style={{ width: '100%' }} defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography><b>Team Members Details</b></Typography>
              </AccordionSummary>
              <AccordionDetails>
                <div style={{ width: '100%' }}>

                  {/* Map through the team members state to render text fields */}
                  {teamMembers.map((teamMember, index) => (
                    <div key={index} style={{ marginBottom: 10, display: 'flex', alignItems: 'center' }}>
                      <Typography variant="body1" style={{ marginRight: '10px' }}>Member Name:</Typography>
                      <TextField
                        value={teamMember.fullName}
                        disabled={index==0 || !isLeader || isIdeaAccepted}
                        error={
                          isEmpty(teamMember.fullName)
                          }
                        onChange={(e) => handleTeamMemberChange(e.target.value, index, 'fullName')}
                        
                        style={{ marginRight: '10px', ...( !teamMember.fullName && { borderColor: 'red' }) }}
                      />
                      <Typography variant="body1" style={{ marginRight: '10px' }}>Member Email:</Typography>
                      <TextField
                        value={teamMember.email}
                        disabled={index==0 || !isLeader || isIdeaAccepted}
                        error={
                          isEmpty(teamMember.email) || isInvalidEmail(teamMember.email)
                          }
                        onChange={(e) => handleTeamMemberChange(e.target.value, index, 'email')}
                        style={{ marginRight: '10px' }}
                      />
                      {/* Button to remove team member */}
                      {index > 0 &&  isLeader && !isIdeaAccepted && (
                        <Button onClick={() => removeTeamMember(index)} variant="contained" color="error">
                          Remove
                        </Button>
                      )}
                    </div>
                  ))}
                  {/* Button to add team member */}
                  {teamMembers.length < 4 && isLeader && !isIdeaAccepted && (
                    <Button onClick={addTeamMember} variant="contained" color="success">
                      Add
                    </Button>
                  )}
                </div>
              </AccordionDetails>
            </Accordion>
          </Grid>
          <Grid item xs={1} />
        </Grid>
        <br/>
        {/* <Container style={{ maxWidth: 'calc(100% - 32px)', marginLeft: '8px', marginRight: '8px' }}> */}
          <Grid container spacing={2}>
          <Grid item xs={1} />
          <Grid item xs={10}>

      <Accordion style={{ width: '100%' }} >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography><b>General Details</b></Typography>
        </AccordionSummary>
        <AccordionDetails>
        <TeamDetailsInput inputLabel={"Team Name: *"} inputField={teamName} setInputField={setTeamName} isRequired={true} isDisabled={!isLeader || isIdeaAccepted}/>
          <IdeaTitleInput ideaTitle={ideaTitle} setIdeaTitle={setIdeaTitle} isDisabled={!isLeader || isIdeaAccepted} />
          <IdeaDescriptionInput ideaDescription={ideaDescription} 
          setIdeaDescription={setIdeaDescription} isDisabled={!isLeader || isIdeaAccepted}
          minWords={20} maxWords={100} />
          <DomainInput domain={domain} setDomain={setDomain} isDisabled={!isLeader || isIdeaAccepted}/>

        </AccordionDetails>
      </Accordion>
      </Grid>
          <Grid item xs={1} />
        </Grid>
      
      

        <br/>
      {/* Uncomment block after panelist approval code is ready. */}
      { isIdeaAccepted &&
      <Grid container spacing={2}>
      <Grid item xs={1} />
      <Grid item xs={10}>
        <Accordion >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography><b>File Submission</b></Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
             
          </Typography>
          {/* <TeamDetailsInput inputLabel={"Submission Link: "} inputField={projectLink} setInputField={setProjectLink} isRequired={false} isDisabled={!isLeader } /> */}
          <SubmissionInput inputLabel={"Submission Link: "} inputField={projectLink} setInputField={setProjectLink} isRequired={true} isDisabled={!isLeader } />
          {/* Set is required to conditionally true if idea is selected */}
        </AccordionDetails>
      </Accordion>
      </Grid>
          <Grid item xs={1} />
        </Grid>
      }
                  
      {/* <button onClick={handleSubmit} style = {{ margin: '20px 0' }}>Submit Idea</button> */}
      {isLeader &&
      <Grid container spacing={2}>
        <Grid item xs={1} />
      <Grid item xs={10} style={{ textAlign: 'center' }}>
      <Tooltip title={toolTipMessage} placement="right">
        <span>
        <Button
                  type="submit"
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={isSubmitNotAllowed}
                  sx={{ mt: 3, mb: 2 }}
        >
                  Submit
        </Button>
        </span>
      </Tooltip>
      <Grid item xs={1} />
      </Grid>
      </Grid>
      }
        {/* <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        PaperProps={{
          sx: {
            height: 'calc(100% - 64px)',
            top: 64,
          },
          
        }}
        variant="permanent"
        anchor="right"
      >

        <List>
        <ListItem key={"Start Time: 01/03/2024"} disablePadding>
        <ListItemButton>
                <ListItemIcon>
                  {<AccessAlarmIcon />}
                </ListItemIcon>
                <ListItemText primary={"Start Time: 01/03/2024"} />
        </ListItemButton>
        </ListItem>
        <br/>
        <ListItem key={"End Time: 01/04/2024"} disablePadding>
        <ListItemButton>
                <ListItemIcon>
                  {<AccessAlarmIcon />}
                </ListItemIcon>
                <ListItemText primary={"End Time: 01/04/2024"} />
        </ListItemButton>
        </ListItem>
        <ListItem key={{submissionStatus}} disablePadding>
        <ListItemButton>
                <ListItemIcon>
                  {<ArrowUpwardIcon />}
                </ListItemIcon>
                <ListItemText primary={`Submission Status: ${submissionStatus}`} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        
        </ListItem>
        <br/>
        </List>

        <br/>

      </Drawer> */}
    {/* </Grid>
    </Grid> */}
      </Container>
      {/* <div style={{position: 'fixed', width: '100%', bottom: 0}}>

      </div> */}
    {/* <Footer></Footer> */}

    </div>
  );
};

export default IdeaSubmission;
