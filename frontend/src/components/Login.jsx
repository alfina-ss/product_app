// import React from 'react'

// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';

// const Login = () => {
//   return (
//     <>
//        <TextField id="outlined-basic" label="Outlined" variant="outlined" /><br></br>
//       <TextField id="outlined-basic" label="Outlined" variant="outlined" /><br></br>
//         <Button variant="contained">Login</Button>
// </>
//   )
// }

// export default Login




import React from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const Login = () => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      sx={{ backgroundColor: "#f4f6f8" }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          width: 350,
          borderRadius: 3,
          backgroundColor: "#fff"
        }}
      >
        <Typography variant="h5" align="center" fontWeight="bold" gutterBottom>
          Login
        </Typography>

        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          margin="normal"
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="outlined"
          margin="normal"
        />

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2, py: 1.2, fontWeight: "bold" }}
        >
          Login
        </Button>
      </Paper>
    </Box>
  )
}

export default Login;
