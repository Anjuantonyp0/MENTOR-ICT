import React from 'react'
import { Link } from 'react-router-dom';
import {AppBar,Typography, Toolbar, Button} from '@mui/material'
import logo from './logo/ict logo.png'
export const Navbar = () => {
  const button={
    marginRight:"110px",
    padding:"10px",
    fontSize:"1.2rem",
    fontWeight:"700",
    padding:'0.3rem 1.4rem',
  }
   
  return (
    <>
        <AppBar >
            <Toolbar>
              <img 
    src={logo}
    alt="Logo" 
    style={{ width: 50, height: 50, marginRight: 8 }} 
  />
                <Typography variant="h4"sx={{flexGrow:6}}></Typography>
                <Button style={button} color='blue' variant="contained"to="/home" component={Link}>Home</Button>

                <Button style={button} color='success' variant="contained"to="/login" component={Link}>Login</Button>
                <Button style={button}color='warning'variant="contained"to="/signup" component={Link}>Signup</Button>

            <logout/>
                 
        </Toolbar>
        </AppBar>
    </> 
 )
}
