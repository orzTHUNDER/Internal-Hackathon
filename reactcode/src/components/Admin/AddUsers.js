import React, { useEffect, useState } from 'react'
import { DataGrid } from '@mui/x-data-grid';
import { Button, Grid, Container, Alert } from '@mui/material';
import { useDispatch } from 'react-redux'
import axios from 'axios';
import BASE_URL from '../../global variables/globalVariable';
import { obtainPendingJudgesAndPanelistsFunction, setMessage, setMessageType, setOpenSnackBar } from '../../redux/adminSlice';
import Navbar from '../NavBar';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux'
import SnackBarComponent from '../SnackBarComponent';

const columns = [
  { field: 'fullName', headerName: 'Full Name', width: 200 },
  { field: 'email', headerName: 'Email', width: 200 },
  { field: 'domain', headerName: 'Domain', width: 200},
  { field: 'experience', headerName: 'Experience(in years)', width: 200 },
];

const RenderTable = ({pendingUserData, selectedRows, setSelectedRows}) => {
  
  const handleSelectionChange = (newSelection) => {
    setSelectedRows(newSelection);
  };
  return(
    <>
      <div style={{ height: pendingUserData.length === 0 ? 170 : 'auto', width: '100%' }}>
      <DataGrid
        rows={pendingUserData}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 5 },
          },
        }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        onRowSelectionModelChange={handleSelectionChange}
        selectionModel={selectedRows}
      />
    </div>
    </>
  )
}

const AcceptUsers = async(selectedRows,dispatch) => {

  const token = sessionStorage.getItem("token");
  try{

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const responseData = await axios.put(`${BASE_URL}/acceptstatus`, 
       selectedRows,
       config
    )
    // refresh table rows dynamically
    obtainPendingJudgesAndPanelistsFunction(dispatch)

    dispatch(setOpenSnackBar(true))
    dispatch(setMessage("Accepted successfully"))
    dispatch(setMessageType("success"))
    }
    catch(error){
        console.error(error)
        dispatch(setOpenSnackBar(true))
        dispatch(setMessage("Server error"))
        dispatch(setMessageType("error"))
    }
}

const RejectUsers = async(selectedRows,dispatch) => {
  const token = sessionStorage.getItem("token");
  try{

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      }
    };


    const responseData = await axios.put(`${BASE_URL}/rejectstatus`, 
       selectedRows,
       config
    )
    obtainPendingJudgesAndPanelistsFunction(dispatch)

    dispatch(setOpenSnackBar(true))
    dispatch(setMessage("Rejected successfully"))
    dispatch(setMessageType("success"))
    }
    catch(error){
        console.error(error)
        dispatch(setOpenSnackBar(true))
        dispatch(setMessage("Server error"))
        dispatch(setMessageType("error"))
    }
}

const StatusButtons = ({selectedRows,dispatch}) => {
  return(
    <>
    <Grid container spacing={2}>
      <Grid item xs={1} />
      <Grid item xs={10} style={{ textAlign: 'center',marginBottom:"100px" }}>
        <Button 
        onClick={()=>AcceptUsers(selectedRows,dispatch)} 
        variant="contained" color="success" style={{marginRight:"20px"}}>
        Accept
        </Button>
        <Button 
        onClick={()=>RejectUsers(selectedRows,dispatch)} 
        variant="contained" color="error">
        Reject
        </Button>
    <Grid item xs={1} />
    </Grid>
    </Grid>
    
  </>
  )
}

const AlertMessage = ({pendingUserData}) => {
return(
  pendingUserData.length === 0 && 
    <Alert severity="success" style={{marginBottom:"20px"}}>Great work {sessionStorage.getItem("userName")}! All details have been reviewed.</Alert>
                
)
}

const AddUsers = ({pendingUserData}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const dispatch = useDispatch()
  const navigate = useNavigate();
  const message = useSelector((state) => state.admin.message)
  const openSnackBar = useSelector((state) => state.admin.openSnackBar)
  const messageType = useSelector((state) => state.admin.messageType)

  useEffect( () => {
    if(sessionStorage.getItem("role")!="Administrator"){
      navigate("/");
    }
        obtainPendingJudgesAndPanelistsFunction(dispatch)
  },[])
  return (
    <div style={{marginTop:"80px"}}>
      <SnackBarComponent 
      message={message} 
      open={openSnackBar} 
      setOpen={(whenClosed)=>{dispatch(setOpenSnackBar(whenClosed))}} 
      type={messageType} />
      <Container maxWidth="xl">
      <AlertMessage pendingUserData={pendingUserData}/>
      <Navbar/>
      <RenderTable pendingUserData={pendingUserData}
      selectedRows={selectedRows}
      setSelectedRows={setSelectedRows} />
      <br/>
      {
        pendingUserData.length != 0 &&
      <StatusButtons selectedRows={selectedRows} 
      dispatch={dispatch}
      />
      }
      </Container>
    </div>
  )
}

export default AddUsers
