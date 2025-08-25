import {React, useState} from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Grid,
  Paper,
} from '@mui/material';
import { CheckCircle, Cancel } from '@mui/icons-material';
import '../styles/TeamBox.css';
import axios from 'axios';
import BASE_URL from '../global variables/globalVariable';
import ModalComponent from './ModalComponent';
import { useNavigate } from 'react-router-dom';
import SnackBarComponent from './SnackBarComponent';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const TeamBox = ({ 
  teamName, ideaTitle, domain, ideaDescription, 
  ideaId, fetchTeamDetails, setOpenSnackBar, setType,
  message, setMessage }) => {

  const[visible, setVisible] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  const navigate = useNavigate();

  const handleClick = async (action) => {
    const token = sessionStorage.getItem("token");
    try {
      

      if (action === 'accept') {
        const response = await axios.put(`${BASE_URL}/ideas/${ideaId}/accept`, {}, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        } );
        setOpenSnackBar(true);
        setMessage("Idea accepted successfully");
        setType("success")
        fetchTeamDetails()
      } else if (action === 'reject') {
        const response = await axios.put(`${BASE_URL}/ideas/${ideaId}/reject`, {}, {
          headers: {
            Authorization: `Bearer ${token}`,
        },
        } );
        setOpenSnackBar(true);
        setMessage("Idea rejected successfully");
        setType("success")
        fetchTeamDetails()
      }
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
      setOpenSnackBar(true);
      setMessage(error.response.data);
      setType("error")
    }
    }
  };
  return (
    <>
    <ModalComponent message={message} open={openModal} setOpen={setOpenModal} />

    <Paper elevation={3} square={false} className="TeamBox1" border={1} p={2} mb={3} onClick={() => setVisible(!visible)} style={{ position: 'relative',marginBottom:"40px" }}>
    {/* <Box className="TeamBox1" border={1} p={2} mb={3} onClick={() => setVisible(true)}> */}
    <div style={{marginLeft:"20px",marginBottom:"20px",marginRight:"20px",marginTop:"20px"}}>
      <div style={{marginLeft: '200px !important'}}>
        {!visible && <KeyboardArrowDownIcon ></KeyboardArrowDownIcon>}
        {visible && <KeyboardArrowUpIcon></KeyboardArrowUpIcon>}
      </div>
    <Typography variant="h6" color='black' className='teamname'>{teamName}</Typography>
    <Typography variant="body1" color='black' className='idea'>Idea: {ideaTitle}</Typography>
    <Typography variant="body1" color='black' className='domain'>Domain: {domain}</Typography>
    {!visible &&<div style={{paddingBottom:"20px"}}></div>}
    {visible && <Typography variant="body1" color='black' className='description'>Description: {ideaDescription}</Typography>}
    </div>

    {/* { visible && buttonsVisible && <  Grid container spacing={2} className='accept-reject-buttons'>
      <Grid item>
        <IconButton color="success" className='accept-reject' onClick={() => handleClick('accept')} >
          <CheckCircle />
        </IconButton>
      </Grid>
      <Grid item>
        <IconButton color="error" className='accept-reject' onClick={() => handleClick('reject') }>
          <Cancel />
        </IconButton>
      </Grid>
    </Grid>} */}
    {
      visible && buttonsVisible &&
          <Grid container spacing={2}>
          <Grid item xs={1} />
          <Grid item xs={10} style={{ textAlign: 'center',marginBottom:"20px" }}>
            <Button 
            onClick={() => handleClick('accept')} 
            variant="contained" color="success" style={{marginRight:"20px"}}>
            Accept
            </Button>
            <Button 
            onClick={() => handleClick('reject')} 
            variant="contained" color="error">
            Reject
            </Button>
        <Grid item xs={1} />
        </Grid>
        </Grid>
    }
    {/* </Box> */}
</Paper>


    {/* <Box className="TeamBox1" border={1} p={2} mb={3} onClick={() => setVisible(true)}>

    <ModalComponent message={message} open={openModal} setOpen={setOpenModal} />
    <Typography variant="h6" color='black' className='teamname'>{teamName}</Typography>
    <Typography variant="body1" color='black' className='idea'>Idea: {ideaTitle}</Typography>
    <Typography variant="body1" color='black' className='domain'>Domain: {domain}</Typography>
    {visible && <Typography variant="body1" color='black' className='description'>Description: {ideaDescription}</Typography>}

    { visible && buttonsVisible && <  Grid container spacing={2} className='accept-reject-buttons'>
      <Grid item>
        <IconButton color="success" className='accept-reject' onClick={() => handleClick('accept')} >
          <CheckCircle />
        </IconButton>
      </Grid>
      <Grid item>
        <IconButton color="error" className='accept-reject' onClick={() => handleClick('reject') }>
          <Cancel />
        </IconButton>
      </Grid>
    </Grid>}
    </Box>  */}
    </>
  );
};

export default TeamBox;
