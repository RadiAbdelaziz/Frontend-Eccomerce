import React from 'react'
import  Box  from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Link } from "react-router-dom";
import { useState } from 'react';
import  axios  from 'axios';


const Register = () => {
  const [email , setEmail ] = useState("")
  const [userName , setUserName ] = useState("")
  const [password , setPassword ] = useState("")
  const addUser = async () => {
    console.log("yes")
    try {
     const response = await axios.post("https://dummyjson.com/auth/login", {
  username: userName,
  password: password
  });
  console.log(response.data)

      
    }catch (error){
      console.log(error)
    }
  }


  return (
     <Box
      height="50vh"
      maxWidth="500px"
      width={{xs : "350px" , md : "500px"}}
      margin="30px auto"
      bgcolor="#f5f5f5"
      padding="20px"
      
    >
      <Box>

         <Typography variant="h5" align="center" gutterBottom>
          Create Account
        </Typography>

        <Typography variant="body2" align="center" color="text.secondary" mb={3}>
          Sign up to get started
        </Typography>
      </Box>

        <Box component="form" noValidate autoComplete="off">
          <TextField
            fullWidth
            label="UserName"
            type="name"
            margin="normal"
            variant="outlined"
            value={userName}
            
            onChange={(e)=> setUserName(e.target.value)}
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            variant="outlined"
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            variant="outlined"
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
          />

          <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={()=> addUser()}
            sx={{ mt: 3, borderRadius: 2 , backgroundColor : "var(--third-color)" }}
          >
            Register
          </Button>
          
        <Typography variant="body2" align="center" mt={2}>
          Already have an account? <Link to="/login" style={{color : "var(--third-color)" }}>Login</Link>
        </Typography>
        </Box>

        

      
      </Box>
  )
}

export default Register
