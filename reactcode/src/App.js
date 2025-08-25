// App.js
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate  } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Signup from "./components/Signup";
import Login from "./components/Login";
import FAQ from "./components/FAQ";
import Rules from "./components/Rules";
import IdeaSubmission from "./components/IdeaSubmission";
import Judges from "./components/Judges";
import PanelistDashboard from "./components/PanelistDashboard";
import JudgeDashboard from "./components/JudgesDashboard";
import JudgePage from "./components/JudgePage";
import Results from "./components/Results";
import Apply from "./components/ApplyNow";
import ForgotPassword from "./components/ForgotPassword";
import TimelineComponent from "./components/Timeline";
import AddUsers from "./components/Admin/AddUsers";
import { useSelector } from 'react-redux'
import Deadlines from "./components/Admin/Deadlines";



const App = () => {

  const pendingPanelistData = useSelector((state) => state.admin.pendingPanelistData)
  const pendingJudgeData = useSelector((state) => state.admin.pendingJudgeData)
  return (
    <Router>
      <Routes>
      <Route path="/" element={<Navigate to="/Home" />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/FAQ" element={<FAQ />} />
        <Route path="/Rules" element={<Rules />} />
        <Route path="/Judges" element={<Judges />} />
        {/* <Route path="/Timeline" element={<TimelineComponent></TimelineComponent>} /> */}
        <Route path="/Signup" element={<Signup></Signup>} />
        <Route path="/Login" element={<Login></Login>} />
        <Route path="/ApplyNow" element={<Apply></Apply>} />
        
        <Route
          path="/IdeaSubmission"
          element={<IdeaSubmission></IdeaSubmission>}
        />
        <Route
          path="/PanelistDashboard"
          element={<PanelistDashboard></PanelistDashboard>}
        />
        <Route
          path="/JudgeDashboard"
          element={<JudgeDashboard></JudgeDashboard>}
        />

        <Route path="/JudgePage" element={<JudgePage></JudgePage>} />
        <Route path="/results" element={<Results></Results>} />
        <Route path="/Deadlines" element={<Deadlines></Deadlines>}></Route>
        <Route path="/ReviewPanelists" element={<AddUsers pendingUserData={pendingPanelistData}></AddUsers>}></Route>
        <Route path="/ReviewJudges" element={<AddUsers pendingUserData={pendingJudgeData}></AddUsers>}></Route>
        <Route path="/ForgotPassword" element={<ForgotPassword></ForgotPassword>}></Route>
        <Route path="/Timeline" element={<TimelineComponent></TimelineComponent>}></Route>
      </Routes>
    </Router>
  );
};

export default App;