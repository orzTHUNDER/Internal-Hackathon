// import React, { useState } from 'react';
// import HorizontalTimeline from 'react-horizontal-timeline';

// const App = () => {
//   // Initialize DateTimes state
//   const [DateTimes, setDateTimes] = useState({
//     hackathonStartTime: "TBD",
//     ideaPageStartTime: "2024-04-05T07:10:00",
//     panelDashboardStartTime: null,
//     fileSubmissionStartTime: null,
//     judgeDashboardStartTime: null,
//     hackathonEndTime: null,
//     ideaPageEndTime: null,
//     panelDashboardEndTime: null,
//     fileSubmissionEndTime: null,
//     judgeDashboardEndTime: null
//   });

//   // Extract and sort the dates from the DateTimes object
//   const sortedDates = Object.values(DateTimes)
//     .filter(date => date !== null && date !== "TBD")
//     .sort((a, b) => new Date(a) - new Date(b));

//   // Concatenate the sortedDates array with the existing VALUES array
//   const VALUES = [
//     ...sortedDates
//   ];

//   const [value, setValue] = useState(0);
//   const [previous, setPrevious] = useState(0);

//   return (
//     <div>
//       {/* Bounding box for the Timeline */}
//       <div style={{ width: '80vw', height: '100px', margin: '0 auto' }}>
//         <HorizontalTimeline
//           index={value}
//           indexClick={(index) => {
//             setValue(index);
//             setPrevious(value);
//           }}
//           values={VALUES}
//         />
//       </div>
//       <div className='text-center'>
//         {/* any arbitrary component can go here */}
//         {value}
//       </div>
//     </div>
//   );
// };

// export default App;


import React, { useState, useEffect } from 'react';
// import HorizontalTimeline from 'react-horizontal-timeline';
import CountdownTimer from './CountdownTimer';
import SignUp from './Signup';
import Button from '@mui/material/Button';
import '../styles/Timeline.css';
import axios from 'axios';
import BASE_URL from '../global variables/globalVariable';
import dayjs from 'dayjs';

const TimelineComponent = () => {
    const april15thTimestamp = new Date('2024-04-15').getTime(); // Assuming the year is 2023
    
    useEffect(() => {
        obtainExistingDeadlines();
      },[])

      const obtainExistingDeadlines = async() => {
        try {
          const response = await axios.get(`${BASE_URL}/hackathonTimeline`);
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

    // Initialize DateTimes state
    const [DateTimes, setDateTimes] = useState({
        hackathonStartTime: "2024-03-20T07:10:00",
        ideaPageStartTime: "2024-03-30T07:10:00",
        panelDashboardStartTime: "2024-04-15T07:10:00",
        fileSubmissionStartTime: "2024-04-25T07:10:00",
        judgeDashboardStartTime: "2024-05-20T07:10:00",
        hackathonEndTime: "2024-05-05T07:10:00",
        ideaPageEndTime: "2024-04-10T07:10:00",
        panelDashboardEndTime: "2024-04-20T07:10:00",
        fileSubmissionEndTime: "2024-05-15T07:10:00",
        judgeDashboardEndTime: "2024-05-25T07:10:00"
    });

    // Extract and sort the dates from the DateTimes object
    const sortedDates = Object.entries(DateTimes)
        .map(([key, value]) => ({ key, date: value }))
        .filter(({ date }) => date !== null && date !== "TBD")
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    // Find the default index equal to or before the current date
    const currentDate = new Date().toISOString();
    let defaultIndex = 0;
    for (let i = 0; i < sortedDates.length; i++) {
        if (new Date(sortedDates[i].date) <= new Date(currentDate)) {
            defaultIndex = i;
        } else {
            break;
        }
    }

    // Concatenate the sortedDates array with the existing VALUES array
    const VALUES = sortedDates.map(({ date }) => date);

    const [value, setValue] = useState(defaultIndex);
    const [previous, setPrevious] = useState(defaultIndex);
    const [selectedDateMessage, setSelectedDateMessage] = useState('');

    useEffect(() => {
        handleDateClick(defaultIndex);
    }, []);

    const handleDateClick = (index) => {
        const clickedDate = sortedDates[index];
        switch (clickedDate.key) {
            case 'hackathonStartTime':
                setSelectedDateMessage('Hackathon starts!');
                break;
            case 'hackathonEndTime':
                setSelectedDateMessage('Hackathon ends!');
                break;
            case 'ideaPageStartTime':
                setSelectedDateMessage('Idea submission starts!');
                break;
            case 'ideaPageEndTime':
                setSelectedDateMessage('Idea submission ends!');
                break;
            case 'panelDashboardStartTime':
                setSelectedDateMessage('Panel review starts!');
                break;
            case 'panelDashboardEndTime':
                setSelectedDateMessage('Panel review ends!');
                break;
            case 'fileSubmissionStartTime':
                setSelectedDateMessage('File submission starts!');
                break;
            case 'fileSubmissionEndTime':
                setSelectedDateMessage('File submission ends!');
                break;
            case 'judgeDashboardStartTime':
                setSelectedDateMessage('Judge review starts!');
                break;
            case 'judgeDashboardEndTime':
                setSelectedDateMessage('Judge review ends!');
                break;
            default:
                setSelectedDateMessage('');
        }
        setValue(index);
        setPrevious(value);
    };

    return (
        <div>
            {/* Bounding box for the Timeline */}
            {/* <div className='timeline-horizontal'>
                <HorizontalTimeline
                    index={value}
                    indexClick={handleDateClick}
                    values={VALUES}
                />
            </div>
            <div className='text-center'>
                Display selected date message
                {selectedDateMessage && (
                    <div>
                        <p className='event-info'>{selectedDateMessage}</p>
                    </div>
                )}
            </div> */}

            <div>
                    <h1 style={{textAlign:"center", marginTop:"15vh", marginBottom:"-3vh"}}> HACKATHON ENDS IN:</h1>
                    <CountdownTimer targetDate={DateTimes.hackathonEndTime} />

            </div>
            <Button variant="contained" href="/signup" className='register-now'>
                Register Now!
            </Button>
        </div>
    );
};

export default TimelineComponent;
