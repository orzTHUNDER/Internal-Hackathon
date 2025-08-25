import { React, useState } from "react";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Grid,
  Tooltip,
  Paper,
} from "@mui/material";
import { CheckCircle, Cancel } from "@mui/icons-material";
import "../styles/TeamBox.css";
import { Link } from "react-router-dom";
import InfoIcon from '@mui/icons-material/Info';


const theme = createTheme({
  typography: {
    fontFamily: 'Roboto', // Specify your desired font family here
    fontSize: 16
  },
});

const JDTeamBox = ({ teamName, idea, domain, ideaId }) => {
  return (
    <ThemeProvider theme={theme}>
    <Paper elevation={3} square={false} className="TeamBox1" border={1} p={2} mb={3}  style={{ position: 'relative',marginBottom:"40px" }}>
    <div style={{marginLeft:"20px",marginRight:"20px"}}>
      <Grid container >
        <Grid item xs={2}>
        <Typography variant="h6" color="black" className="teamname" style={{paddingTop:"20px"}}>
            {teamName}
        </Typography>
        </Grid>
        {/* <Grid item xs={3}>
        <Tooltip fontSize="small" style={{marginTop:"28px",justifyContent: 'center'}} placement="right" title="Click on the Idea Title to rate it.">
          <InfoIcon></InfoIcon>
          </Tooltip>
        </Grid> */}
      </Grid>
      <Typography variant="body1" color="black">
        Idea: {idea}
      </Typography>
      <Typography variant="body1" color="black" style={{paddingBottom:"20px"}}>
        Domain: {domain}
      </Typography>

      <Grid container spacing={2}>
      <Grid item xs={1} />
      <Grid item xs={10} style={{ textAlign: 'center',marginBottom:"20px" }}>
      <Link to={`/JudgePage?ideaId=${ideaId}`} style={{ textDecoration: 'none' }}>
      <Button 
            variant="contained"  style={{marginBottom:"20px"}}>
            Rate Idea
      </Button>
      </Link>
      <Grid item xs={1} />
      </Grid>
      </Grid>
    </div>
    </Paper>

    {/* <Box className="TeamBox1" border={1} p={2} mb={3}>
      <Grid container>
        <Grid item xs={2}>
        <Typography variant="h6" color="black">
          <Link
            to={`/JudgePage?ideaId=${ideaId}`}
            style={{ textDecoration: 'none' ,textAlign: 'center', fontWeight:'bold', fontSize:'20px'}}
          >
            {teamName}
          </Link>
        </Typography>
        </Grid>
        <Grid item xs={3}>
        <Tooltip fontSize="small" style={{marginTop:"8px",justifyContent: 'center'}} placement="right" title="Click on the Idea Title to rate it.">
          <InfoIcon></InfoIcon>
          </Tooltip>
        </Grid>
      </Grid>
      <Typography variant="body1" color="black">
        Idea: {idea}
      </Typography>
      <Typography variant="body1" color="black">
        Domain: {domain}
      </Typography>
    </Box> */}
    </ThemeProvider>
  );
};

export default JDTeamBox;
