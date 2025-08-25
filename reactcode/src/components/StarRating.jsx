// StarRating.jsx
import * as React from 'react';
import Rating from '@mui/material/Rating';
import Box from '@mui/material/Box';
import StarIcon from '@mui/icons-material/Star';

import './StarRating.css';

const labels = {
  0.5: '0.5/5',
  1: '1/5',
  1.5: '1.5/5',
  2: '2/5',
  2.5: '2.5/5',
  3: '3/5',
  3.5: '3.5/5',
  4: '4/5',
  4.5: '4.5/5',
  5: '5/5',
};

function getLabelText(value) {
  return `${value} Star${value !== 1 ? 's' : ''}, ${labels[value]}`;
}

export default function HoverRating({value, onChangeCriteria}) {
  //const [value, setValue] = React.useState(null); // Initialize value state to null
  const [hover, setHover] = React.useState(-1);

  return (
    <Box
      sx={{
        // width: 200,
        // marginLeft: '50px',
        display: 'flex',
        alignItems: 'center',
      }}
     >
      <Rating
        name="hover-feedback"
        value={value}
        precision={0.5}
        getLabelText={getLabelText}
        onChange={(event, newValue) => {
          onChangeCriteria(newValue);
        }}
        onChangeActive={(event, newHover) => {
          setHover(newHover);
        }}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
      />
      {/* {value !== null && (
        <Box sx={{ mt: 1, marginTop:0, marginLeft:'5px' }}>{labels[hover !== -1 ? hover : value]}</Box>
      )} */}
    </Box>
  );
}