import { Link } from "react-router-dom";

import { Box, Typography, Button, Stack, Paper } from "@mui/material";

export default function Home() {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 5,
        textAlign: "center",
        borderRadius: 3,
      }}
    >
      <Typography variant="h3" sx={{ mb: 2, fontWeight: "bold" }}>
        Courier Collection System
      </Typography>

      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        Manage courier bookings and track shipments easily
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ justifyContent: "center" }}
      >
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/add-courier"
          sx={{ bgcolor: "#111", color: "#fff" }}
        >
          Add Courier
        </Button>

        <Button
          variant="outlined"
          size="large"
          component={Link}
          to="/track"
          sx={{ borderColor: "#111", color: "#111" }}
        >
          Track Package
        </Button>
      </Stack>

      <Box sx={{ mt: 5 }}>
        <Typography variant="body1">Features:</Typography>

        <Typography color="text.secondary">- Courier Booking</Typography>

        <Typography color="text.secondary">- Package Tracking</Typography>

        <Typography color="text.secondary">
          - Delivery Status Monitoring
        </Typography>
      </Box>
    </Paper>
  );
}
