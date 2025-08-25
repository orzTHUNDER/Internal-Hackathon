import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Alert } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function ModalComponent({message,open,setOpen}) {
//   const [open, setOpen] = React.useState(false);
//   const handleOpen = () => setOpen(true);
//   const handleClose = () => setOpen(false);
// onClose redirect to home page, no need to automatically redirect

  return (
    <div>
      <Modal
        open={open}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
          <Alert severity="error" style={{textAlign:"center !important"}}>{message}</Alert>
          </Typography>
          <Typography id="modal-modal-description" variant="h7" component="h6" sx={{ mt: 2 }} style={{textAlign:"center"}}>
          You will be redirected to the home page.
    </Typography>

        </Box>
      </Modal>
    </div>
  );
}