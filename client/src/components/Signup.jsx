import React from "react";
import { Grid, Paper, TextField, Button, Typography } from "@mui/material";

export const Signup = () => {
  const paperStyle = {
    padding: "40px 30px",
    height: "65vh",
    width: "400px",
    margin: "1000px auto",
    borderRadius: "20px",
    boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.2)",
    background: "linear-gradient(135deg, #ffffff, #f1f5f9)",
  };

  const btnStyle = {
    marginTop: "25px",
    padding: "12px",
    fontWeight: "bold",
    fontSize: "16px",
    textTransform: "none",
    borderRadius: "10px",
  };

  return (
    <Grid align="center">
      <Paper elevation={10} style={paperStyle}>
        <Typography variant="h4" align="center" gutterBottom style={{ fontWeight: "bold", color: "#1e3c72" }}>
          Sign Up
        </Typography>
        <TextField
          label="Full Name"
          placeholder="Enter your name"
          fullWidth
          required
          margin="normal"
        />
        <TextField
          label="Email"
          placeholder="Enter your email"
          type="email"
          fullWidth
          required
          margin="normal"
        />
        <TextField
          label="Password"
          placeholder="Enter password"
          type="password"
          fullWidth
          required
          margin="normal"
        />
        <TextField
          label="Confirm Password"
          placeholder="Re-enter password"
          type="password"
          fullWidth
          required
          margin="normal"
        />
        <Button
          type="submit"
          color="primary"
          variant="contained"
          fullWidth
          style={btnStyle}
        >
          Sign Up
        </Button>
        <Typography align="center" style={{ marginTop: "15px" }}>
          Already have an account? <span style={{ color: "blue", cursor: "pointer" }}>Login</span>
        </Typography>
      </Paper>
    </Grid>
  );
};
