// Home.js
import React from 'react';
import About from './About';
import FAQ from './FAQ';
import Rules from './Rules';
import Judges from './Judges';
import SignUp from './Signup';
import MergedLogin from './Login';
import Navbar from './NavBar';
import Footer from './Footer';
import '../styles/Home.css'
import CountdownTimer from './CountdownTimer';
import TimelineComponent from './Timeline';

const Home = () => {

  return (
    <div className='home-container'> {/* Adjust the padding based on your navbar height */}
      <Navbar />
      <section id="home" className='home-sections'>
        {/* <h1>Home Section</h1> */}
        {/* Your image goes here */}
        <img
          src="/background.jpeg"
          alt="Code-nexus"
          className='code-nexus-img'
          // style={{ maxWidth: '100%', height:'100%'}}
        />
      </section>
      
      <section id="about" className='home-sections'>
      <br></br>
      <br></br>
      <br></br>
      <About />
        {/* <h2>About Section</h2> */}
        {/* About component goes here */}
        
      </section>

      <section id="timeline" className='home-sections'>
      {/* <br></br>
      <br></br>
      <br></br> */}
      
        <TimelineComponent />
        
      </section>

      <section id="rules" className='home-sections'>
      {/* <br></br>
      <br></br> */}
      
        <Rules />
        {/* <h2>Rules Section</h2> */}
        {/* Rules component goes here */}
        
      </section>
      
      <section id="judges" className='home-sections'>
        <Judges />
        {/* <h2>Our Judges</h2> */}
        {/* Judges component goes here */}
        
      </section>

      <section id="faqs" className='home-sections'>
        <FAQ />
        {/* <h2>FAQs Section</h2> */}
        {/* FAQs component goes here */}
        
      </section>

      <Footer></Footer>
    </div>
  );
};

export default Home;
