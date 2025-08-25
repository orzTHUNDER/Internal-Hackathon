// Judges.js
import React, { useState } from 'react';
import '../styles/Judges.css';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

// const dummyData = [
//   { id: 1, name: 'Judge 1', image: '/male2.jpg' },
//   { id: 2, name: 'Judge 2', image: '/female.jpg' },
//   { id: 3, name: 'Judge 3', image: '/male2.jpg' },
//   // Add more dummy data as needed
// ];

const Judges = () => {
  // const [currentIndex, setCurrentIndex] = useState(0);

  // const handlePrev = () => {
  //   setCurrentIndex((prev) => (prev - 1 + dummyData.length) % dummyData.length);
  // };

  // const handleNext = () => {
  //   setCurrentIndex((prev) => (prev + 1) % dummyData.length);
  // };

  return (
    <div className="judges-body">
      <div className='apply-judge'>
      <h2>Ready to wield your expertise and influence innovation? Become a judge or panelist with us!</h2>
      <Stack direction="row" spacing={2}>
      <Button variant="contained" href="/ApplyNow" className='apply-btn'>
        APPLY NOW!
      </Button>
    </Stack>
      </div>
      {/* <h2 className='judges-title'>Our Judges</h2>
      <div className='judges-container'>
      <ArrowBackIcon className="arrow" onClick={handlePrev} />
      <div className="judge-group">
        {[currentIndex, (currentIndex + 1) % dummyData.length].map((index) => (
          <div key={dummyData[index].id} className="judge-item">
            <img src={dummyData[index].image} alt={dummyData[index].name} />
            <p>{dummyData[index].name}</p>
          </div>
        ))}
      </div>
      <ArrowForwardIcon className="arrow" onClick={handleNext} />
      </div> */}
      
    </div>
  );
};

export default Judges;


// import React, { useState, useEffect } from 'react';

// const JudgesCarousel = () => {
//   const [judges, setJudges] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Replace 'your-api-endpoint' with the actual API endpoint that returns the judge data
//   const apiEndpoint = 'your-api-endpoint';

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(apiEndpoint);
//         const data = await response.json();
//         setJudges(data);
//       } catch (error) {
//         console.error('Error fetching judge data:', error);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleNext = () => {
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % judges.length);
//   };

//   const handlePrev = () => {
//     setCurrentIndex((prevIndex) => (prevIndex - 1 + judges.length) % judges.length);
//   };

//   return (
//     <div>
//       <button onClick={handlePrev}>&lt;</button>
//       {judges.map((judge, index) => (
//         <div key={index} style={{ display: index === currentIndex || index === (currentIndex + 1) % judges.length ? 'block' : 'none' }}>
//           <img src={judge.imageUrl} alt={`Judge ${index + 1}`} />
//           <p>{judge.name}</p>
//         </div>
//       ))}
//       <button onClick={handleNext}>&gt;</button>
//     </div>
//   );
// };

// export default JudgesCarousel;
