// import React, { useState, useEffect } from 'react';
// import TextField from '@mui/material/TextField';

// import HourglassBottomTwoToneIcon from '@mui/icons-material/HourglassBottomTwoTone';

// import NavBar from './NavBar';
// import TeamAndDomainSelector from './TeamAndDomainSelector';
// import StarRating from './StarRating';
// import Footer from './Footer';
// import './JudgePage.css'; // Import CSS file for styling
// import axios from "axios";
// import { useSearchParams } from 'react-router-dom';




// const JudgePage = () => {
//   // const [ideaTitle, setIdeaTitle] = useState('');
//   // const [ideaDomain, setIdeaDomain] = useState('');
//   // const [ideaDescription, setIdeaDescription] = useState('');
//   const [criteria1, setCriteria1] = useState(0);
//   const [criteria2, setCriteria2] = useState(0);
//   const [criteria3, setCriteria3] = useState(0);
//   const [criteria4, setCriteria4] = useState(0);
//   const [criteria5, setCriteria5] = useState(0);
//   const [startTime, setStartTime] = useState(0);
//   const [endTime, setEndTime] = useState('');
//   const [timeRemaining, setTimeRemaining] = useState('');
//   const [teams, setTeams] = useState([]);
//   const [selectedTeam, setSelectedTeam] = useState([]);
//   const [link, setLink] = useState('');

//   // useEffect(() => {
//   //   fetchTeamData();
//   // }, []);

//   // const fetchTeamData = async () => {
//   //   try {
//   //     const userId = sessionStorage.getItem("userId");
//   //     const response = await axios.get(
//   //       `http://localhost:8080/judgeDashboard/${userId}`
//   //     );
//   //     console.log("DAATA:",response.data)
//   //     setTeams(response.data);
//   //   } catch (error) {
//   //     console.error('Error fetching team data:', error);
//   //   }
//   // };


//   // const handleTeamChange = async (ideaId) => {
//   //   setSelectedTeam(ideaId);
//   //   try {
//   //     // const [searchParams] = useSearchParams();
//   //     // const ideaId = searchParams.get('ideaId');
//   //     const response = await axios.get(
//   //       `http://localhost:8080/judgeIdea/${ideaId}`
//   //     );
//   //     // const response = await fetch(`your-backend-team-idea-api-url/${teamId}`);
//   //     // if (!response.ok) {
//   //     //   throw new Error('Failed to fetch team idea data');
//   //     // }
//   //     setSelectedTeam(response.data);
//   //     console.log("DAATA2:",selectedTeam);
//   //     // setIdeaTitle(selectedTeam.ideaTitle);
//   //     // setIdeaDomain(selectedTeam.domain);
//   //     // setIdeaDescription(selectedTeam.ideaDescription);
//   //   } catch (error) {
//   //     console.error('Error fetching team idea data:', error);
//   //   }
//   // };
//   const [rendered, setRendered] = useState(false);

//   useEffect(() => {
//     fetchFormData();
//     const timeoutId = setTimeout(() => {
//       setRendered(true);
//     }, 50000); // 5000 milliseconds = 5 seconds

//     // Clear the timeout if the component unmounts before the timeout completes
//     return () => clearTimeout(timeoutId);
//   }, []);

//   // useEffect(() => {
//   //   // Fetch data from backend API
//   //   fetchFormData();
//   // },[]);   // Empty dependency array ensures useEffect runs only once on component mount

//   useEffect(() => {
//     // Calculate time remaining here (if needed)
//   }, [startTime, endTime]);

//   const [searchParams] = useSearchParams();
//   const ideaId = searchParams.get('ideaId');

//   const fetchFormData = async () => {
//     try {
//       console.log("IID", ideaId)
//       const response = await axios.get(
//         `http://localhost:8080/judgeIdea/${ideaId}`
//       );
//       // const response = await fetch('your-backend-api-url');
//       // if (!response.ok) {
//       //   throw new Error('Failed to fetch data');
//       // }
//       setSelectedTeam(response.data);
//       console.log("DAATA3:", response.data);
//       console.log("DAATA3:", selectedTeam);

//       // setIdeaTitle(data.ideaTitle);
//       // setIdeaDomain(data.domain);
//       // setIdeaDescription(data.ideaDescription);
//       // setStartTime(data.startTime); // Set start time from backend
//       // setEndTime(data.endTime); // Set end time from backend
//       // Set other state variables as needed
//       // Set other state variables as needed
//       // setLink(data.link);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     }
//   };

//   const calculateTimeRemaining = () => {
//     const currentTime = new Date().getTime();
//     const remaining = Math.max(0, endTime - currentTime);
//     setTimeRemaining(remaining);
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     const judgeId = sessionStorage.getItem("userId");
//     const weights = {
//       criteria1: 0.2,
//       criteria2: 0.2,
//       criteria3: 0.2,
//       criteria4: 0.2,
//       criteria5: 0.2,
//     };

//     const formData = new FormData(event.target);

//     const scores = {
//       criteria1: formData.get('criteria1'),
//       criteria2: formData.get('criteria2'),
//       criteria3: formData.get('criteria3'),
//       criteria4: formData.get('criteria4'),
//       criteria5: formData.get('criteria5'),
//     };

//     const weightedMean = Object.entries(weights).reduce((acc, [criteria, weight]) => {
//       return acc + weight * eval(criteria); // Assuming criteria1, criteria2, etc. are variables in scope
//     }, 0);
//     // console.log(judgeId);
//     // console.log(ideaId);
//     // console.log(criteria1);
//     // console.log(criteria2);
//     // console.log(criteria3);
//     // console.log(criteria4);
//     // console.log(criteria5);
//     let url = "/updateRatings/{judgeId}/{ideaId}/{weightedMean}";
//     url = url
//       .replace("{judgeId}", judgeId)
//       .replace("{ideaId}", ideaId)
//       .replace("{weightedMean}", weightedMean);
//     try {
//       const response = await axios.put('http://localhost:8080' + url, {
//         ideaId,
//         judgeId,
//         weightedMean,
//         // ideaTitle,
//         // ideaDomain,
//         // ideaDescription,
//         // criteria1,
//         // criteria2,
//         // criteria3,
//         // criteria4,
//         // criteria5,
//       }
//         //  {
//         //   headers: {
//         //     'Content-Type': 'application/json',
//         //   },
//         // }
//       );

//       if (!response.ok) {
//         throw new Error('Failed to submit data');
//       }

//       // Handle success response from the server
//       console.log('Data submitted successfully!');
//     } catch (error) {
//       console.error('Error submitting data:', error);
//     }
//   };


//   return (
//     <>
//       <NavBar />
//       <div className="judge-page-container">
//         {/* <TeamAndDomainSelector
//           teams={teams}
//           onTeamChange={handleTeamChange}
//         /> */}
//         <div>
//           <form onSubmit={handleSubmit}>
//             <div className="idea-title-wrapper">
//               <label className='labelColor'>Idea Title:</label>
//               <div className="input-wrapper">

//                 <TextField
//                   disabled
//                   id="idea-title"
//                   defaultValue={selectedTeam.ideaTtile}
//                   fullWidth
//                   multiline
//                   InputProps={{
//                     style: { backgroundColor: 'white' } // Set placeholder background color
//                   }}
//                 />
//                 <a href={link} target="_blank" rel="noopener noreferrer" className="link-button">Link</a>
//               </div>
//             </div>
//             <div className='idea-domain'>
//               <label className='labelColor'>Idea Domain:</label>
//               <TextField
//                 disabled
//                 id="idea-domain"
//                 defaultValue={selectedTeam.domain}
//                 multiline
//                 fullWidth
//                 InputProps={{
//                   style: { backgroundColor: 'white' } // Set placeholder background color
//                 }}
//               />
//             </div>
//             <div className='idea-description'>
//               <label className='labelColor'>Idea Description:</label>
//               <TextField
//                 disabled
//                 id="idea-description"
//                 defaultValue={selectedTeam.ideaDescription}
//                 multiline
//                 fullWidth
//                 InputProps={{
//                   style: { backgroundColor: 'white' } // Set placeholder background color
//                 }}
//               />
//             </div>

//             <div className="criteria-main-container">
//               <div className="rating-tab">
//                 <label>Rating:</label>
//               </div>
//               <div className="criteria-container">
//                 <label className='ratingsLabel'>Technical complexity:</label>
//                 <StarRating name="criteria1" value={criteria1} onChange={setCriteria1} />
//               </div>
//               <div className="criteria-container">
//                 <label className='ratingsLabel'>Creativity:</label>
//                 <StarRating name="criteria2" value={criteria2} onChange={setCriteria2} />
//               </div>
//               <div className="criteria-container">
//                 <label className='ratingsLabel'>Potential impact:</label>
//                 <StarRating name="criteria3" value={criteria3} onChange={setCriteria3} />
//               </div>
//               <div className="criteria-container">
//                 <label className='ratingsLabel'>Execution:</label>
//                 <StarRating name="criteria4" value={criteria4} onChange={setCriteria4} />
//               </div>
//               <div className="criteria-container">
//                 <label className='ratingsLabel'>Presentation:</label>
//                 <StarRating name="criteria5" value={criteria5} onChange={setCriteria5} />
//               </div>
//             </div>
//             <button type="submit" className="submit-button">
//               Submit
//             </button>
//           </form>
//         </div>


//         {/* <div className="info-window">
//           <div>Start Time: {startTime}</div>
//           <div>End Time: {endTime}</div>
//           <div className="time-remaining">
//             <HourglassBottomTwoToneIcon />
//             <div>Time Remaining: {timeRemaining}</div>
//           </div>
//         </div> */}
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default JudgePage;

















import React, { useState, useEffect } from 'react';
import TextField from '@mui/material/TextField';
import { Button, Grid } from '@mui/material';
import HourglassBottomTwoToneIcon from '@mui/icons-material/HourglassBottomTwoTone';
import BASE_URL from '../global variables/globalVariable';
import NavBar from './NavBar';
import TeamAndDomainSelector from './TeamAndDomainSelector';
import StarRating from './StarRating';
import Footer from './Footer';
import './JudgePage.css'; // Import CSS file for styling
import axios from "axios";
import { useSearchParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import ModalComponent from './ModalComponent';
import SnackBarComponent from './SnackBarComponent';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';


const JudgePage = () => {
  // const [ideaTitle, setIdeaTitle] = useState('');
  // const [ideaDomain, setIdeaDomain] = useState('');
  // const [ideaDescription, setIdeaDescription] = useState('');
  const [criteria1, setCriteria1] = useState(0);
  const [criteria2, setCriteria2] = useState(0);
  const [criteria3, setCriteria3] = useState(0);
  const [criteria4, setCriteria4] = useState(0);
  const [criteria5, setCriteria5] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState('');
  const [timeRemaining, setTimeRemaining] = useState('');
  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState([]);
  const [link, setLink] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [message,setMessage] = useState([]);
  const [openSnackBar, setOpenSnackBar] = useState(false);
  const [type,setType] = useState('');

  const navigate = useNavigate();
  useEffect(() => {
    if (sessionStorage.getItem("role") != "Judge") {
      navigate("/");
    }
  }, [])

  // useEffect(() => {
  //   fetchTeamData();
  // }, []);

  // const fetchTeamData = async () => {
  //   try {
  //     const userId = sessionStorage.getItem("userId");
  //     const response = await axios.get(
  //       `http://localhost:8080/judgeDashboard/${userId}`
  //     );
  //     console.log("DAATA:",response.data)
  //     setTeams(response.data);
  //   } catch (error) {
  //     console.error('Error fetching team data:', error);
  //   }
  // };


  // const handleTeamChange = async (ideaId) => {
  //   setSelectedTeam(ideaId);
  //   try {
  //     // const [searchParams] = useSearchParams();
  //     // const ideaId = searchParams.get('ideaId');
  //     const response = await axios.get(
  //       `http://localhost:8080/judgeIdea/${ideaId}`
  //     );
  //     // const response = await fetch(`your-backend-team-idea-api-url/${teamId}`);
  //     // if (!response.ok) {
  //     //   throw new Error('Failed to fetch team idea data');
  //     // }
  //     setSelectedTeam(response.data);
  //     console.log("DAATA2:",selectedTeam);
  //     // setIdeaTitle(selectedTeam.ideaTitle);
  //     // setIdeaDomain(selectedTeam.domain);
  //     // setIdeaDescription(selectedTeam.ideaDescription);
  //   } catch (error) {
  //     console.error('Error fetching team idea data:', error);
  //   }
  // };
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    fetchFormData();
    const timeoutId = setTimeout(() => {
      setRendered(true);
    }, 50000); // 5000 milliseconds = 5 seconds

    // Clear the timeout if the component unmounts before the timeout completes
    return () => clearTimeout(timeoutId);
  }, []);

  // useEffect(() => {
  //   // Fetch data from backend API
  //   fetchFormData();
  // },[]);   // Empty dependency array ensures useEffect runs only once on component mount

  useEffect(() => {
    // Calculate time remaining here (if needed)
  }, [startTime, endTime]);

  const [searchParams] = useSearchParams();
  const ideaId = searchParams.get('ideaId');

  const fetchFormData = async () => {
    const token = sessionStorage.getItem("token");
    try {
      console.log("IID", ideaId)
      const response = await axios.get(
        `${BASE_URL}/judgeIdea/${ideaId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // const response = await fetch('your-backend-api-url');
      // if (!response.ok) {
      //   throw new Error('Failed to fetch data');
      // }
      setSelectedTeam(response.data);
      console.log("DAATA3:", response.data);
      console.log("DAATA3:", selectedTeam);

      // setIdeaTitle(data.ideaTitle);
      // setIdeaDomain(data.domain);
      // setIdeaDescription(data.ideaDescription);
      // setStartTime(data.startTime); // Set start time from backend
      // setEndTime(data.endTime); // Set end time from backend
      // Set other state variables as needed
      // Set other state variables as needed
      // setLink(data.link);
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
      console.error('Error fetching data:', error);
      setOpenSnackBar(true);
      setMessage(error.response.data);
      setType("error")
    }
    }
  };

  const calculateTimeRemaining = () => {
    const currentTime = new Date().getTime();
    const remaining = Math.max(0, endTime - currentTime);
    setTimeRemaining(remaining);
  };

  const handleSubmit = async (event) => {
    const token = sessionStorage.getItem("token");
    event.preventDefault();
    const judgeId = sessionStorage.getItem("userId");
    const weights = {
      criteria1: 0.2,
      criteria2: 0.2,
      criteria3: 0.2,
      criteria4: 0.2,
      criteria5: 0.2,
    };
    // const weightedMean = Object.entries(weights).reduce((acc, [criteria, weight]) => {
    //   return acc + weight * eval(criteria); // Assuming criteria1, criteria2, etc. are variables in scope
    // }, 0);
    const weightedMean = (
      weights.criteria1 * criteria1 +
      weights.criteria2 * criteria2 +
      weights.criteria3 * criteria3 +
      weights.criteria4 * criteria4 +
      weights.criteria5 * criteria5
    );
    console.log(judgeId);
    console.log(ideaId);
    console.log(criteria1);
    console.log(criteria2);
    console.log(criteria3);
    console.log(criteria4);
    console.log(criteria5);
    console.log(weightedMean);
    let url = "/judge/updateRatings";
    // url = url
    //   .replace("{judgeId}", judgeId)
    //   .replace("{ideaId}", ideaId)
    //   .replace("{weightedMean}", weightedMean);
    try {
      const response = await axios.put(`${BASE_URL}` + url, {
        ideaId,
        judgeId,
        scores:{
        weightedScore: weightedMean,
        technicalComplexity: criteria1,
        creativity: criteria2,
        potentialImpact: criteria3,
        execution: criteria4,
        presentation: criteria5
        }
      
        // ideaTitle,
        // ideaDomain,
        // ideaDescription,
        // criteria1,
        // criteria2,
        // criteria3,
        // criteria4,
        // criteria5,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
        //  {
        //   headers: {
        //     'Content-Type': 'application/json',
        //   },
        // }
      );
      // console.log(response);
      // if (!response.ok) {
      //   throw new Error('Failed to submit data2');
      // }

      // Handle success response from the server
      setOpenSnackBar(true);
      setMessage("Data submitted successfully");
      setType("success")
      const delayedNavigation = () => {
        setTimeout(() => {
          navigate("/JudgeDashboard");
        }, 3000); 
      }
      delayedNavigation()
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
      console.error('Error submitting data:', error);
      setOpenSnackBar(true);
      setMessage(error.response.data);
      setType("error")
      }
    }
  };

  return(
    <div className='judepage' style={{marginBottom:'-20px'}}>
    <NavBar />
    <ModalComponent message={message} open={openModal} setOpen={setOpenModal} />
    <SnackBarComponent message={message} open={openSnackBar} setOpen={setOpenSnackBar} type={type} />
      <div className="judge-page-container" >
        <div className='idea-details'>

          <h2 className='teamname-judgepage'> TEAM NAME </h2>
          <div className='title-domain-desc'>
          <div className="idea-title-wrapper">
            <div className="input-wrapper">
            <h2 className='labelColor'>Idea Title:</h2>
            <h3 style={{fontWeight:100}}>{selectedTeam.ideaTtile}</h3>              
            {/* <TextField
              disabled
              id="idea-title"
              defaultValue={selectedTeam.ideaTtile}
              fullWidth
              multiline
              InputProps={{
              style: { backgroundColor: 'white' } 
              }}
              /> */}
              {/* <a href={link} target="_blank" rel="noopener noreferrer" className="link-button">Link</a> */}
            </div>
            <Link to={selectedTeam.fileLink} target="_blank" rel="noopener noreferrer" className="link-button">Link</Link>
          </div>
          <div className='idea-domain'>
                <h2 className='labelColor'>Idea Domain:</h2>
                <h3 style={{fontWeight:100}}>{selectedTeam.domain}</h3>              

                {/* <TextField
                  disabled
                  id="idea-domain"
                  defaultValue={selectedTeam.domain}
                  multiline
                  fullWidth
                  InputProps={{
                    style: { backgroundColor: 'white' } // Set placeholder background color
                  }}
                /> */}
          </div>
          <div className='idea-description'>
                <h2 className='description-title'>Idea Description:</h2>
                <h6 style={{fontWeight:100}} className='description-body-judge'>{selectedTeam.ideaDescription}</h6>              
                {/* <TextField
                  disabled
                  id="idea-description"
                  defaultValue={selectedTeam.ideaDescription}
                  multiline
                  fullWidth
                  InputProps={{
                    style: { backgroundColor: 'white' } // Set placeholder background color
                  }}
                /> */}
          </div>
          </div>
        </div>

        <div className='rating-form'>
          <Card sx={{ maxWidth: 345 }} className='rating-card'>
            <CardActionArea>
              <CardContent className='rating-card-content' > 
                <div className='rating-title'>
                  <img src="/technical-complexity.svg" alt="" srcSet="" />
                  <Typography gutterBottom variant="h6" component="div" style={{fontSize:'15px', fontWeight:600}}>
                    Technical Complexity
                  </Typography>
                </div>
              
                <StarRating value={criteria1} onChangeCriteria={setCriteria1}/>
              </CardContent>
            </CardActionArea>
          </Card>

          <Card sx={{ maxWidth: 345 }} className='rating-card'>
            <CardActionArea>
              <CardContent className='rating-card-content' >
                <div className='rating-title' style={{alignItems:'center'}}>
                  <img src="/creativity.svg" alt="" srcSet="" style={{height:'45px', marginLeft:'-10px', marginRight:'-5px', marginBottom:'-10px', marginTop:'-10px'}}/>
                  <Typography gutterBottom variant="h6" component="div" style={{fontSize:'15px', fontWeight:600}}>
                    Creativity
                  </Typography>
                </div> 
              
                <StarRating value={criteria2} onChangeCriteria={setCriteria2} />
              </CardContent>
            </CardActionArea>
          </Card>


          <Card sx={{ maxWidth: 345 }} className='rating-card'>
            <CardActionArea>
              <CardContent className='rating-card-content' > 
                <div className='rating-title'>
                  <img src="/community.svg" alt="" />
                  <Typography gutterBottom variant="h6" component="div" style={{fontSize:'15px', fontWeight:600}}>
                    Potential Impact:
                  </Typography>                  
                </div>

                <StarRating value={criteria3} onChangeCriteria={setCriteria3} />
              </CardContent>
            </CardActionArea>
          </Card>

          <Card sx={{ maxWidth: 345 }} className='rating-card'>
            <CardActionArea>
              <CardContent className='rating-card-content' > 
                <div className='rating-title'>
                  <img src="/execution.svg" alt="" srcSet="" />
                  <Typography gutterBottom variant="h6" component="div" style={{fontSize:'15px', fontWeight:600}}>
                    Execution:
                  </Typography>
                </div>
               
                <StarRating value={criteria4} onChangeCriteria={setCriteria4} />
              </CardContent>
            </CardActionArea>
          </Card>

          <Card sx={{ maxWidth: 345 }} className='rating-card'>
            <CardActionArea>
              <CardContent className='rating-card-content' > 
                <div className='rating-title'>
                  <img src="/presentation.svg" alt="" srcSet="" />
                  <Typography gutterBottom variant="h6" component="div" style={{fontSize:'15px', fontWeight:600}}>
                    Presentation:
                  </Typography>
                </div>
          
                <StarRating value={criteria5} onChangeCriteria={setCriteria5} />
              </CardContent>
            </CardActionArea>
          </Card>

          {/* <div className="criteria-container">
                  <label className='ratingsLabel'>Technical complexity:</label>
                  <StarRating value={criteria1} onChangeCriteria={setCriteria1} />
          </div>
          <div className="criteria-container">
                  <label className='ratingsLabel'>Creativity:</label>
                  <StarRating value={criteria2} onChangeCriteria={setCriteria2} />
          </div>
          <div className="criteria-container">
                  <label className='ratingsLabel'>Potential impact:</label>
                  <StarRating value={criteria3} onChangeCriteria={setCriteria3} />
          </div>
          <div className="criteria-container">
                  <label className='ratingsLabel'>Execution:</label>
                  <StarRating value={criteria4} onChangeCriteria={setCriteria4} />
          </div>
          <div className="criteria-container">
                  <label className='ratingsLabel'>Presentation:</label>
                  <StarRating value={criteria5} onChangeCriteria={setCriteria5} />
          </div> */}
                      <Grid container spacing={2}>
            <Grid item xs={1} />
            <Grid item xs={10} style={{ textAlign: 'center' }}>
            <Button type="submit" variant="contained" className='rating-submit'>
              Submit
            </Button>
            <Grid item xs={1} />
          </Grid>
          </Grid>
        </div>
        
      </div>
      
    </div>
  )
};

export default JudgePage;