import Alert from '@mui/material/Alert';
import { TextField, Button, Typography, Container, MenuItem, Select,Grid, Tabs, Tab, AppBar, Tooltip } from '@mui/material';
import { isEmpty,isInvalidEmail, isValidUrl } from './helperFunctions';
import Textarea from '@mui/joy/Textarea';
import { useState } from 'react';
import InfoIcon from '@mui/icons-material/Info';


export const InformationComponent = ({submissionStatus,isLeader}) => {
    const userName = sessionStorage.getItem("userName")
    return(
      <>
    {submissionStatus === "Not Submitted" && isLeader &&
    <Alert severity="info">Welcome {userName}, kindly fill in your team details and idea details.</Alert>}
    
    {submissionStatus === "Not Submitted" && !isLeader &&
    <Alert severity="info">Welcome {userName}, kindly request your team leader to fill in your team details and idea details.</Alert>}
    
    {submissionStatus === "Submitted" &&
    <Alert severity="info">Welcome {userName}, your team's idea has been submitted and is in review by panelists.</Alert>}
    
    {submissionStatus === "Accepted" && isLeader 
         &&<Alert severity="success">Congratulations {userName}! Your team's idea has been selected! Kindly provide your final file submission for evaluation by judges.</Alert>}
  
  {submissionStatus === "Accepted" && !isLeader 
         &&<Alert severity="success">Congratulations {userName}! Your team's idea has been selected! Kindly request your team leader to provide the final file submission for evaluation by judges.</Alert>}
    {submissionStatus === "Rejected" 
         &&<Alert severity="error">Sorry {userName}! Your team's idea has been rejected.</Alert>}
      </>
    )
  }

export const IdeaTitleInput = ({ideaTitle,setIdeaTitle,isDisabled}) => {
    return(
      <Grid container alignItems="center">
        <Grid item xs={2}>
            <label>Idea Title:*</label>
        </Grid>
        <Grid item xs={6}>
              <TextField
              fullWidth
              disabled={isDisabled}
              id="outlined-basic" label="" variant="outlined" value={ideaTitle} 
              error={isEmpty(ideaTitle)}
              onChange={(e) => setIdeaTitle(e.target.value)} style={{ margin: '20px 0' }} />
              <br />
        </Grid>
      </Grid>
    )
  }
  

export const IdeaDescriptionInput = ({ ideaDescription, setIdeaDescription, isDisabled, minWords, maxWords }) => {
  const [errorMessage, setErrorMessage] = useState('');
  
  const handleChange = (event) => {
    const text = event.target.value;
    const wordCount = text.trim().split(/\s+/).length;
    if (minWords && wordCount < minWords) {
      setErrorMessage(`Minimum word count is ${minWords}`);
    } else if (maxWords && wordCount > maxWords) {
      setErrorMessage(`Maximum word count is ${maxWords}`);
    } else {
      setErrorMessage('');
    }
    setIdeaDescription(text);

  };

  return (
    <Grid container alignItems="center">
      <Grid item xs={2}>
        <label>Idea Description:*</label>
      </Grid>
      <Grid item xs={6}>
        <Textarea
          minRows={3}
          maxRows={8}
          disabled={isDisabled}
          error={Boolean(errorMessage) || isEmpty(ideaDescription)}
          value={ideaDescription}
          onChange={(e) => handleChange(e)}
        />
      </Grid>
      <Grid item xs={2}>
        <Tooltip style={{marginLeft:"10px"}} placement="right" title="Enter a minimum of 20 words, maximum of 100 words">
            <InfoIcon></InfoIcon>
        </Tooltip>
      </Grid>
    </Grid>
  );
};
  
export const DomainInput = ({domain,setDomain,isDisabled}) => {
    return(
      <Grid container alignItems="center">
        <Grid item xs={2}>
            <label>Domain Used:* </label>
        </Grid>
        <Grid item xs={6}>
              <Select
                      value={domain}
                      disabled={isDisabled}
                      onChange={(e) => setDomain(e.target.value)}
                      error={isEmpty(domain)}
                      variant="outlined"
                      displayEmpty
                      fullWidth
                      style={{ margin: '20px 0' }}
                    >
                      <MenuItem value="" disabled>
                        Select Domain
                      </MenuItem>
                      <MenuItem value="Web Development">Web Development</MenuItem>
                      <MenuItem value="App Development">App Development</MenuItem>
                      <MenuItem value="Machine Learning">Machine Learning</MenuItem>
                      <MenuItem value="Cyber Security">Cyber Security</MenuItem>
                    </Select>
  
        </Grid>
      </Grid>
    )
  }


export const TeamDetailsInput = ({inputLabel, inputField,setInputField,isRequired,isDisabled}) => {
    return(
    <Grid container alignItems="center">
        <Grid item xs={2}>
            <label>{inputLabel} </label>
        </Grid>
        <Grid item xs={6}>
            <TextField 
            disabled={isDisabled}
            error={isRequired ? isEmpty(inputField): ""}
            fullWidth 
            id="outlined-basic" 
            label="" 
            variant="outlined" 
            size="medium"
            value={inputField} 
            
            onChange={(e) => setInputField(e.target.value)} 
            
            />
        </Grid>
    </Grid>
    )
  } 

  export const SubmissionInput = ({inputLabel, inputField,setInputField,isRequired,isDisabled}) => {
    return(
    <Grid container alignItems="center">
        <Grid item xs={2}>
            <label>{inputLabel} </label>
        </Grid>
        <Grid item xs={6}>
            <TextField 
            disabled={isDisabled}
            error={isRequired ? isValidUrl(inputField): ""}
            fullWidth 
            id="outlined-basic" 
            label="" 
            variant="outlined" 
            size="medium"
            value={inputField} 
            
            onChange={(e) => setInputField(e.target.value)} 
            
            />
        </Grid>
    </Grid>
    )
  }
export const TeamDetailsEmailInput = ({inputLabel, inputField,setInputField,isRequired,isDisabled}) => {
    return(
    <Grid container alignItems="center">
        <Grid item xs={2}>
            <label>{inputLabel} </label>
        </Grid>
        <Grid item xs={6}>
            <TextField 
            disabled={isDisabled}
            error={isRequired? 
              isEmpty(inputField) || isInvalidEmail(inputField)
              :!isEmpty(inputField) && isInvalidEmail(inputField)}
            fullWidth 
            id="outlined-basic" 
            label="" 
            variant="outlined" 
            size="medium"
            value={inputField} 
            
            onChange={(e) => setInputField(e.target.value)} 
            />
        </Grid>
    </Grid>
    )
  } 