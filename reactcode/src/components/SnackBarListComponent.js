import * as React from 'react';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

export default function SnackBarListComponent({message,open,setOpen,type}) {

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  return (
    <div>
      <Snackbar open={open} autoHideDuration={20000} onClose={handleClose} anchorOrigin={{ vertical: 'top', horizontal: 'center' }} >
        <Alert
          
          onClose={handleClose}
          severity={type}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {message.length === 1 ? message.map( (str,index) =>{
            return (
                <div key={index}>{str}</div>
            )
          })
          :
          message.map( (str,index) =>{
            return (
                <div key={index}>{index+1}.{str}</div>
            )
          })
        }
        </Alert>
      </Snackbar>
    </div>
  );
}