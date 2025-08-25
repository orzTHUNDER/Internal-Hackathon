import React, { useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import './TeamAndDomainSelector.css'; // Import CSS file for styling

const TeamAndDomainSelector = ({ teams, onTeamChange }) => {
  const [selectedTeam, setSelectedTeam] = useState('');
  console.log(teams);
  const handleTeamChange = (event) => {
    setSelectedTeam(event.target.value);
    onTeamChange(event.target.value);
  };

  return (
    <div className="selector-container">
      <h3>Team:</h3>
      <Select
        value={selectedTeam}
        onChange={handleTeamChange}
        displayEmpty
        fullWidth
        variant="outlined"
        className="select"
      >
        <MenuItem value="" disabled>
          Select Team
        </MenuItem>
        {teams.map((team) => (
          <MenuItem key={team.ideaId} value={team.ideaId}>
            {team.teamName}
          </MenuItem>
        ))}
      </Select>
    </div>
  );
};

export default TeamAndDomainSelector;