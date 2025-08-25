import React, { useEffect, useState } from 'react';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { Button, Grid, Tooltip, Typography, Container } from '@mui/material';
import dayjs from 'dayjs';
import axios from 'axios';
import BASE_URL from '../../global variables/globalVariable';
import { useNavigate } from 'react-router';
import Navbar from '../NavBar';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SnackBarComponent from '../SnackBarComponent';

const DateTimeComponent = ({keyLabel,selectedDateTime,handleDateTimeChange}) => {
  return(
     <DateTimePicker
    value={selectedDateTime}
    onChange={(e)=>{handleDateTimeChange(e,keyLabel)}}
     />
  )
}

const Deadlines =() => {
  const DateTimeLabels = ["hackathon","ideaPage","panelDashboard","fileSubmission","judgeDashboard"]
  const DateTimeLabelMap = {
    "hackathon": "Overall Hackathon",
  "ideaPage": "Participant Idea Submission",
  "panelDashboard": "Panel Review",
  "fileSubmission":"Participant File Submission",
  "judgeDashboard":"Judge Review"
  } 

  const [DateTimes, setDateTimes] = useState({
    hackathonStartTime: null,
    ideaPageStartTime: null,
    panelDashboardStartTime: null,
    fileSubmissionStartTime: null,
    judgeDashboardStartTime: null,
    hackathonEndTime: null,
    ideaPageEndTime: null,
    panelDashboardEndTime: null,
    fileSubmissionEndTime: null,
    judgeDashboardEndTime: null
    
  })
  const [toolTipMessage, setToolTipMessage] = useState('');
  const [isSubmitNotAllowed, setIsSubmitNotAllowed] = useState(false);
  const [message,setMessage] = useState([]);
  const [openSnackBar, setOpenSnackBar] = useState(false);
  const [type,setType] = useState('');

  const navigate = useNavigate();
  useEffect(() => {
    if(sessionStorage.getItem("role")!="Administrator"){
      navigate("/");
    }
    obtainExistingDeadlines();
  },[])

  const obtainExistingDeadlines = async() => {
    const token = sessionStorage.getItem("token");
    try {
      const response = await axios.get(`${BASE_URL}/admin/hackathonTimeline`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const ISODateTimes = response.data[0]
      let DayjsDateTimes = {}

      /*Convert db based time format to dayjs based format, 
      so that in renders correctly in frontend*/

      Object.keys(ISODateTimes).forEach(key => {
        if(key.includes("Time")){
          DayjsDateTimes[key] = dayjs(ISODateTimes[key])
        }
      })
      setDateTimes(DayjsDateTimes)
    }
    catch(error){
      console.error(error)
    }
  }

  useEffect(() => {
  if( !DateTimes.hackathonStartTime
    || !DateTimes.ideaPageStartTime 
    || !DateTimes.panelDashboardStartTime
    || !DateTimes.fileSubmissionStartTime
    || !DateTimes.judgeDashboardStartTime
    || !DateTimes.hackathonEndTime
    || !DateTimes.ideaPageEndTime
    || !DateTimes.panelDashboardEndTime
    || !DateTimes.fileSubmissionEndTime
    || !DateTimes.judgeDashboardEndTime
    ){
      setIsSubmitNotAllowed(true)
      setToolTipMessage("Fill all deadline dates.")
    }
  else if(dayjs(DateTimes.ideaPageStartTime).isBefore(dayjs(DateTimes.hackathonStartTime) ) ){
      setIsSubmitNotAllowed(true)
      setToolTipMessage("Hackathon start time should be before idea page start time.")
  }
  else if(dayjs(DateTimes.hackathonEndTime).isBefore(dayjs(DateTimes.hackathonStartTime) ) ){
    setIsSubmitNotAllowed(true)
    setToolTipMessage("Hackathon start time should be before hackathon end time.")
  }
  else if(dayjs(DateTimes.ideaPageEndTime).isBefore(dayjs(DateTimes.ideaPageStartTime) ) ){
    setIsSubmitNotAllowed(true)
    setToolTipMessage("Idea page start time should be before idea page end time.")
  }
  else if(dayjs(DateTimes.panelDashboardStartTime).isBefore(dayjs(DateTimes.ideaPageEndTime) ) ){
    setIsSubmitNotAllowed(true)
    setToolTipMessage("Idea page end time should be before panel dashboard start time.")
  }
  else if(dayjs(DateTimes.panelDashboardEndTime).isBefore(dayjs(DateTimes.panelDashboardStartTime) ) ){
    setIsSubmitNotAllowed(true)
    setToolTipMessage("Panel dashboard start time should be before panel dashboard end time.")
  }
  else if(dayjs(DateTimes.fileSubmissionStartTime).isBefore(dayjs(DateTimes.panelDashboardEndTime) ) ){
    setIsSubmitNotAllowed(true)
    setToolTipMessage("Panel dashboard end time should be before file submission start time.")
  }
  else if(dayjs(DateTimes.fileSubmissionEndTime).isBefore(dayjs(DateTimes.fileSubmissionStartTime) ) ){
    setIsSubmitNotAllowed(true)
    setToolTipMessage("File submission start time should be before file submission end time.")
  }
  else if(dayjs(DateTimes.judgeDashboardStartTime).isBefore(dayjs(DateTimes.fileSubmissionEndTime) ) ){
    setIsSubmitNotAllowed(true)
    setToolTipMessage("File submission end time should be before judge dashboard start time.")
  }
  else if(dayjs(DateTimes.judgeDashboardEndTime).isBefore(dayjs(DateTimes.judgeDashboardStartTime) ) ){
    setIsSubmitNotAllowed(true)
    setToolTipMessage("Judge dashboard start time should be before judge dashboard end time.")
  }
  else if(dayjs(DateTimes.hackathonEndTime).isBefore(dayjs(DateTimes.judgeDashboardEndTime) ) ){
    setIsSubmitNotAllowed(true)
    setToolTipMessage("Judge dashboard end time should be before hackathon end time.")
  }
  else{
    setIsSubmitNotAllowed(false)
    setToolTipMessage('')
  }


},[DateTimes])

  const TransformDateTimestoISO = () => {
    let transformDateTimes = {}

    Object.keys(DateTimes).forEach(key => {
        const IST_OFFSET = 330;
        const originalDateObj = new Date(DateTimes[key].$d);
        const isoDateString = originalDateObj.toISOString()
        const isoDateObj = new Date(isoDateString);

        // Add IST offset to the date
        isoDateObj.setMinutes(isoDateObj.getMinutes() + IST_OFFSET);

        // Format the date to ISO 8601-like string to store in db 
        const isoDateWithIST = isoDateObj.toISOString().replace('Z', '');
        transformDateTimes[key] = isoDateWithIST
    })

    return transformDateTimes
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const token = sessionStorage.getItem("token");
    const transformDateTimes = TransformDateTimestoISO()

    try{
      const responseData = await axios.post(`${BASE_URL}/admin/hackathonTimeline`,{
        hackathonName:"Code-Nexus",
        ...transformDateTimes
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      })
      console.log(responseData)
      setOpenSnackBar(true);
      setMessage("Deadlines set successfully");
      setType("success")
    }
    catch(error){
      console.error(error)
      setOpenSnackBar(true);
      setMessage(error.response.data);
      setType("error")
    }
  }


  const handleDateTimeChange = (date,keyLabel) => {
    const DateTimesClone = {...DateTimes,[keyLabel]: date}
    setDateTimes(DateTimesClone);
  };
  const [expanded, setExpanded] = useState(true); // Set initial state to expanded
  const handleChange = (panel) => (event, isExpanded) => {
    if (!isExpanded) { // If the user tries to collapse the Accordion
      setExpanded(true); // Keep it expanded
    }
  };

  return (
    <div style={{marginTop:"100px"}}>
    <Navbar/>
    <SnackBarComponent message={message} open={openSnackBar} setOpen={setOpenSnackBar} type={type} />
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <Container style={{ maxWidth: 'calc(100% - 32px)', marginLeft: '8px', marginRight: '8px' }}>
          <Grid container spacing={2}>
          <Grid item xs={1} />
          <Grid item xs={10}>
            <Accordion style={{ width: '100%' }} expanded={expanded} onChange={handleChange('panel1')}>
              <AccordionSummary>
                <Typography><b>Hackathon Deadlines</b></Typography>
              </AccordionSummary>
              <AccordionDetails>

      {DateTimeLabels.map((label, index) => {
        
        const startTime = DateTimes[`${label}StartTime`];
        const endTime = DateTimes[`${label}EndTime`];
        
        return (
          <div key={index}  style={{ marginBottom: 10,display: 'flex', alignItems: 'center' }}>
            <Grid item xs={3}>
            <Typography variant="body1" >{DateTimeLabelMap[label]} Timeline:</Typography>
            </Grid>
            <Grid item xs={4}>
            <DateTimeComponent keyLabel={`${label}StartTime`}
             selectedDateTime={startTime}
             handleDateTimeChange={handleDateTimeChange}/>
             </Grid>
             <Grid item xs={0.7}>
             -
             </Grid>
             <Grid item xs={5}>
            <DateTimeComponent keyLabel={`${label}EndTime`}
             selectedDateTime={endTime}
             handleDateTimeChange={handleDateTimeChange}/>
             </Grid>
          </div>
        );
      })}
      </AccordionDetails>
            </Accordion>
          </Grid>
          <Grid item xs={1} />
        </Grid>
      </Container>

    </LocalizationProvider>
    

    <Grid container spacing={2}>
        <Grid item xs={1} />
      <Grid item xs={10} style={{ textAlign: 'center',marginBottom:"100px" }}>
    <Tooltip title={toolTipMessage} placement="right">
    <span>
      <Button
                    type="submit"
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={isSubmitNotAllowed}
                    style={{marginTop:"10px",marginBottom:"10px"}}
      >
                    Submit
          </Button>
      </span>
    </Tooltip>
    <Grid item xs={1} />
    </Grid>
    </Grid>

    </div>

  );
}

export default Deadlines;

