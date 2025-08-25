import { createSlice } from '@reduxjs/toolkit'
import axios from 'axios';
import BASE_URL from '../global variables/globalVariable';

export const obtainPendingJudgesAndPanelistsFunction = async(
  dispatch
) => {
  const token = sessionStorage.getItem("token");
  
  try{
  const responseData = await axios.get(`${BASE_URL}/userstatus` , {
  headers: {
  Authorization: `Bearer ${token}`,
  }
  })

  // id field is added as a unique identifier for DataGrid component in 'AddUsers.js'
  const PanelistData = responseData.data.Panelist.map((value)=>{
  return {...value,"id":value.userId}
  })
  const JudgeData = responseData.data.Judge.map((value)=>{
  return {...value,"id":value.userId}
  })
  dispatch(setPendingPanelistData(PanelistData));
  dispatch(setPendingJudgeData(JudgeData));
  }
  catch(error){
  console.error(error)
  }
}

const initialState = {
  pendingPanelistData:[],
  pendingJudgeData:[],
  message: "",
  openSnackBar: "",
  messageType: ""
}

export const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    setPendingPanelistData: (state, action) => {
      state.pendingPanelistData = action.payload;
    },
    setPendingJudgeData: (state, action) => {
      state.pendingJudgeData = action.payload;
    },
    setMessage: (state, action) => {
      state.message = action.payload;
    },
    setOpenSnackBar: (state, action) => {
      state.openSnackBar = action.payload;
    },
    setMessageType: (state, action) => {
      state.messageType = action.payload;
    }
  },
})

export const { 
  setPendingPanelistData,
  setPendingJudgeData,
  setMessage,
  setOpenSnackBar,
  setMessageType
 } = adminSlice.actions

export default adminSlice.reducer