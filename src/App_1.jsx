// import './App.css'
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import Alert from '@mui/material/Alert';

function App() {
  let handleClick = () => {
    console.log("button was clicked");
  };
 
  return (
    <>
      <h1>Material UI Demo</h1>
      <Button>Click here!</Button>
      <Button 
        variant="contained" 
        onClick={handleClick} 
        color="success" 
        size="small"
        endIcon={<SendIcon />}
      >
        Send
      </Button>
      <Button 
        variant="outlined" 
        color="error" 
        size="large"
        startIcon={<DeleteIcon />}
      >
        Delete
      </Button>
      <Button 
        variant="contained" 
        disabled
      >
        Clicke here2
      </Button>
      <Alert severity="error">Delete option is given!</Alert>
    </>
  )
}

export default App
