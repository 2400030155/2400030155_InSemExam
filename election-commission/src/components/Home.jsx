import React from "react";
import { Box, Button, Typography, Container, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1976d2, #42a5f5)",
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={6}
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 4,
            backgroundColor: "white",
          }}
        >
          <Typography variant="h3" fontWeight="bold" gutterBottom color="primary">
            Election Monitoring System
          </Typography>

          <Typography variant="h6" color="text.secondary" gutterBottom>
            Ensuring fair, transparent, and trustworthy elections through data and technology.
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{ mt: 4, borderRadius: 3, px: 4 }}
            onClick={() => navigate("/roles")}
          >
            Get Started
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default Home;
