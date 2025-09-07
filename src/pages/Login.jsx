
import  Box  from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Link } from "react-router-dom";



const Login = () => {
  return (
    <>
    <Box
      minHeight="50vh"
      width= {{xs : "350px" ,md :"500px" }}
      margin="50px auto"
      bgcolor="#f5f5f5"
      padding="20px"
      

    >
      <Box>

       <Typography variant="h5" align="center" gutterBottom>
          Welcome Back
        </Typography>

        <Typography variant="body2" align="center" color="text.secondary" mb={3}>
          Please log in to your account
        </Typography>
      </Box>

        <Box component="form" noValidate autoComplete="off">
          
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            variant="outlined"
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            variant="outlined"
          />

          <Button
            fullWidth
            variant="contained"
            color="primary"
            sx={{ mt: 3, borderRadius: 2 , backgroundColor : "var(--third-color)" }}
          >
            Login
          </Button>
        </Box>

        <Typography variant="body2" align="center" mt={2}>
          Don't have an account? <Link to="/register" style={{color : "var(--third-color)" }}>Register</Link>
        </Typography>

      
      </Box>
    </>
  )
}
export default Login;