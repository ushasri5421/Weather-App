// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import Button from '@mui/material/Button';
// import DeleteIcon from '@mui/icons-material/Delete';
// import SendIcon from '@mui/icons-material/Send';
// import Alert from '@mui/material/Alert';
// import SearchBox from './SearchBox';
// import InfoBox from './InfoBox';


import WeatherApp from "./WeatherApp"
function App() {
  // let handleClick=()=>{
  //   console.log("Button was clicked!")
  // }
  return (
    <>
      {/* <h1>Material UI demo</h1>
      <Button variant="outlined" onClick={handleClick} startIcon={<DeleteIcon />}>Delete</Button>
      <Alert severity="error">Delete option is given!</Alert>
      <Button variant="contained" onClick={handleClick} color="success" size="large" endIcon={<SendIcon />}>Send </Button> */}
      {/* <SearchBox />
      <InfoBox /> */}
      <WeatherApp />
    </>
  )
}

export default App
