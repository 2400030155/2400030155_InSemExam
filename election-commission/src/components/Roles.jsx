import React from "react";
import { Box, Typography } from "@mui/material";

const Roles = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Typography variant="h4" fontWeight="bold">
        Roles Page (Add your categories here)
      </Typography>
    </Box>
  );
};

export default Roles;
