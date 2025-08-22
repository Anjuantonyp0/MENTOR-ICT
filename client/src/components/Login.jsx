import React from "react";
import {
  Grid,
  Paper,
  TextField,
  Button,
  Typography,
  Link,
} from "@mui/material";

export const Login = () => {
  const paperStyle = {
    padding: "40px 30px",
    height: "65vh",
    width: "400px",
    margin: "60px auto",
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
    <Grid
      container
      style={{ minHeight: "100vh", background: "linear-gradient(135deg)" }}
      alignItems="center"
      justifyContent="center"
    >
      <Paper elevation={10} style={paperStyle}>
        <Typography variant="h4" align="center" gutterBottom style={{ fontWeight: "bold", color: "#1e3c72" }}>
          Welcome Back
        </Typography>
        <Typography variant="subtitle1" align="center" gutterBottom style={{ color: "gray" }}>
          Please login to your account
        </Typography>

        <TextField
          label="Email Address"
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

        <Grid container justifyContent="flex-end">
          <Link href="#" underline="hover" style={{ fontSize: "14px", marginTop: "5px" }}>
            Forgot Password?
          </Link>
        </Grid>

        <Button
          type="submit"
          color="primary"
          variant="contained"
          fullWidth
          style={btnStyle}
        >
          Login
        </Button>

        <Typography align="center" style={{ marginTop: "20px", fontSize: "14px" }}>
          Don’t have an account?{" "}
          <Link href="#" underline="hover" style={{ fontWeight: "bold", color: "#1976d2" }}>
            Sign Up
          </Link>
        </Typography>
      </Paper>
    </Grid>
  );
};
