import React, { useState } from "react";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Avatar, Menu, MenuItem, Button, AppBar, ThemeProvider, createTheme  } from '@mui/material';
import "../styles/Navbar.css";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Home from "./Home";

const theme = createTheme({
  components: {
    MuiMenu: {
      styleOverrides: {
        list: {
          backgroundColor: 'black',
          color: 'white'
        },
      },
    },
  },
});

const isActiveLink = (currentTab, link) => {
  return currentTab === link ? "active" : "";
};

const Navbar = () => {
  const location = useLocation(); 
  const [currentTab, setCurrentTab] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [userNameURL, setUserNameURL] = useState(null)

  useEffect(() => {
    // Update the current tab when location changes
    setCurrentTab(location.pathname); 
  }, [location]);

  useEffect(() => {
    const userName = sessionStorage.getItem("userName");
    setUserNameURL(`https://ui-avatars.com/api/name=${userName}&?background=random`) 
  }, []);

  const userId = sessionStorage.getItem("userId");
  const handleLogout = () => {
    sessionStorage.removeItem("userId");
    sessionStorage.removeItem("role");
    sessionStorage.removeItem("userName");
    sessionStorage.removeItem("userEmail");
  };
  
  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (pageURL) => {
    setAnchorEl(null);
    window.location.href = pageURL;
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const url = window.location.href;
  const isHomePage = url.includes('Home');
  const userType = sessionStorage.getItem("role")
  return (
    <div>
      <ThemeProvider theme={theme}>

      <nav>
        <div className="nav-logo">
          <Link to="/">Code-Nexus</Link>
        </div>
        <div className="nav-links">
          <Link to="/" className={isActiveLink(currentTab, "/Home")}>Home</Link>
          {isHomePage && (
            <>
              <a href="#about">About</a>
              <a href="#timeline">Timeline</a>
              <a href="#rules">Rules</a>
              <a href="#faqs">FAQs</a>
            </>
          )}

          {userType === "Participant" &&
            <Link to="/IdeaSubmission" className={isActiveLink(currentTab, "/IdeaSubmission")}>Idea Submission Dashboard</Link>}

          {userType === "Panelist" &&
            <Link to="/PanelistDashboard" className={isActiveLink(currentTab, "/PanelistDashboard")}>Panelist Dashboard</Link>}
           
          {userType === "Judge" &&
            <Link to="/JudgeDashboard" className={isActiveLink(currentTab, "/JudgeDashboard")}>Judge Dashboard</Link>}

          {userType === "Administrator" &&
            <Link to="/Deadlines" className={isActiveLink(currentTab, "/Deadlines")}>Hackathon Deadlines</Link>}

          {userType === "Administrator" &&
            <Link to="/ReviewPanelists" className={isActiveLink(currentTab, "/ReviewPanelists")}>Review Panelists</Link>}
          
          {userType === "Administrator" &&
            <Link to="/ReviewJudges" className={isActiveLink(currentTab, "/ReviewJudges")}>Review Judges</Link>}

        </div>

        <div className="nav-auth">
          {userId ? (
            <div style={{ display: "flex", alignItems: "center" }}>
              <Avatar src= {userNameURL}
              sx={{ width: 30, height: 30 }}
              />
              <div style={{ color: "white", marginLeft: 10 }}>
                {sessionStorage.getItem("userName")}
              </div>
              <Link to="/" onClick={handleLogout}>
                Logout
              </Link>
            </div>
          ) : (
            <>
              {/* Modified Register link with dropdown */}
              <div>
                <Button className="apply-tnr" onClick={handleMenuClick} 
                style={{ textTransform: "none", background: "none", border: "none", cursor: "pointer", color: "white" }}
                >
                  Register <KeyboardArrowDownIcon />
                </Button>
                <Menu
                id="basic-menu"
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                  className="custom-menu"
                >
                  <MenuItem className="apply-tnr" onClick={() => handleMenuItemClick("/signup")}>Participant</MenuItem>
                  <MenuItem className="apply-tnr" onClick={() => handleMenuItemClick("/ApplyNow")}>Panelist or Judge</MenuItem>
                </Menu>
              </div>
              <Button 
                className="apply-tnr"
                style={{  textTransform: "none", background: "none", 
                border: "none", cursor: "pointer", color: "white",
               }}
                >
              <Link to="/login" className={isActiveLink(currentTab, "/login")}>Login</Link>
              </Button>
            </>
          )}
        </div>
      </nav>
      </ThemeProvider>
    </div>
  );
};

export default Navbar;

