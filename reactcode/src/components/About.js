// About.js
import React from 'react';
import '../styles/About.css'

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { createTheme, ThemeProvider } from "@mui/material/styles";

import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';

const theme = createTheme({
  typography: {
    fontFamily: 'Roboto', // Specify your desired font family here
    // fontSize: "16px",
    color:'aliceblue',
  },
});

const About = () => {
  return (
    <ThemeProvider theme={theme}>

    
    <div className='about'> 
      <div >
      <Card sx={{ maxWidth: 300 }} className='about-card'>
      {/* <CardActionArea> */}
      <div className='diversity-logo'>
      <CardMedia
          component="img"
          height="140"
          image="/coding.png"
          alt="green iguana"
          style={{width:'auto'}}
        />
      </div>
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Code-Nexus
          </Typography>
          <Typography variant="body2" /*color="text.secondary"*/>
          It is a prestigious PE-level Hackathon that serves as a platform for innovation and the cultivation of groundbreaking ideas organized annually by Incedo.
          </Typography>
        </CardContent>
      {/* </CardActionArea> */}
    </Card>
      </div>
      <div >
      <Card sx={{ maxWidth: 300 }} className='about-card' >
      {/* <CardActionArea> */}
      <div className='diversity-logo'>
      <CardMedia
          component="img"
          height="140"
          image="/diversity.jpg"
          alt="green iguana"
          style={{width:'auto'}}
        />
      </div>
        
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Diversity
          </Typography>
          <Typography variant="body2" /*color="text.secondary"*/>
          It unites skilled individuals from diverse backgrounds to collaborate, compete, and innovate, collectively pushing the boundaries of technology.          
          </Typography>
        </CardContent>
      {/* </CardActionArea> */}
    </Card>
    
      </div>
      <div >
      <Card sx={{ maxWidth: 300 }} className='about-card'>
      {/* <CardActionArea> */}
        <CardMedia
          component="img"
          height="140"
          image="/out-of-the-box.jpg"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Out-Of-The-Box Ideas
          </Typography>
          <Typography variant="body2" /*color="text.secondary"*/>
          {/* Participants are encouraged to showcase their out-of-the-box thinking and technical powers to innovate new ideas into phenominal projects. */}

          Participants are  encouraged to demonstrate their out-of-the-box thinking, and technical acumen to transform novel concepts into remarkable projects.


          </Typography>
        </CardContent>
      {/* </CardActionArea> */}
    </Card>
    
      </div>
      {/* <p>
      <span id='about-title'>Code-Nexus</span>, organized annually by Incedo, is a prestigious PE-level Hackathon that serves as a platform for innovation and the cultivation of groundbreaking ideas. This dynamic event brings together talented individuals from diverse backgrounds to collaborate, compete, and push the boundaries of technology. Code-Nexus is not just a competition; it is a celebration of creativity and problem-solving, where participants are encouraged to showcase their out-of-the-box thinking and technical prowess. With a focus on finding and implementing the most innovative ideas, Code-Nexus is a testament to Incedo's commitment to fostering a culture of continuous learning and pushing the frontiers of technological excellence. It stands as a testament to the spirit of innovation and collaboration within the tech community, driving participants to explore new horizons and contribute to the evolution of the digital landscape.
      </p> */}
      {/* Your image goes here */}
      {/* <img
        src="https://via.placeholder.com/300"
        alt="About Us"
        style={{ maxWidth: '100%' }}
      /> */}
    </div>
    </ThemeProvider>
  );
};

export default About;
