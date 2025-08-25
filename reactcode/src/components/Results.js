import './Results.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import BASE_URL from '../global variables/globalVariable';
import Navbar from './NavBar';
import Fireworks from '@fireworks-js/react';


function Results() {
  const [ranking,setRanking] = useState([]);
  useEffect(() => {
    obtainResults(ranking,setRanking)
    document.body.classList.add('no-scroll');
  
    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, []);

  const obtainResults = async()=> {
    // uncomment once API is ready in spring boot
    try {
      const response = await axios.get(`${BASE_URL}/winners`);
  
      const responseAns = response.data.results;
      setRanking(responseAns)
      console.log(responseAns)
      console.log(responseAns.length)
      // prefill based on api response , will have 3 cases
      // might also need to set a loading state, to ensure page loads only once the prefilled content is set.
      // if(responseAns && (responseAns.isLeader === false || responseAns.isLeader === true)){ // For both isLeader conditions same states need to be set.So 1 if condn. enough.
  
  
      // }
      // else {
      //   //Keep fields empty
      // }
    } 
   catch (error) {
    console.log(error)
  }
  };

  // useEffect(() => {
  //   function createConfetti() {
  //     const confetti = document.createElement('div');
  //     confetti.classList.add('confetti');
  //     confetti.style.left = `${Math.random() * window.innerWidth}px`;
  //     document.body.appendChild(confetti);

  //     confetti.addEventListener('animationend', () => {
  //       confetti.remove();
  //     });
  //   }

  //   const intervalId = setInterval(createConfetti, 1000);

  //   setTimeout(() => {
  //     clearInterval(intervalId);
  //   }, 10000);
  // }, []);


return (
<>
<div className="background-container">
<Fireworks style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
<div class="card-group">

  <div class="cardsilver">
    <img src="/ressilverb.png" class="card-img-top" alt="..."/>
    <div class="card-body">
      <h5 class="card-title">{ranking.length >=2 ? ranking[1].teamName : "Team 2"}</h5>
      <p class="card-text">{ranking.length >=2 ? ranking[1].ideaTitle : "Idea Title 2"}</p>
    </div>
  </div>

  <div class="cardgolden">
    <img src="/resgoldb.png" class="card-img-top" alt="..."/>
    <div class="card-body">
      <h5 class="card-title">{ranking.length >=1 ? ranking[0].teamName : "Team 1"}</h5>
      <p class="card-text">{ranking.length >=1 ? ranking[0].ideaTitle : "Idea Title 1"}</p>
    </div>
  </div>

  <div class="cardbronze">
    <img src="/resbronzeb.png" class="card-img-top" alt="..."/>
    <div class="card-body">
      <h5 class="card-title">{ranking.length >=3 ? ranking[2].teamName : "Team 3"}</h5>
      <p class="card-text"> {ranking.length >=3 ? ranking[2].ideaTitle : "Idea Title 3"}</p>
    </div>
  </div>
  </div>
  </div>

</>
  );
}

export default Results;
