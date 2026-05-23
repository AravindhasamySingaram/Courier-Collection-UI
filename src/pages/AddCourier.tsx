import { Box, TextField, Button, Typography } from "@mui/material";

export default function AddCourier() {
  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 5, borderRadius: 2, p: 3, bgcolor: "#f4f3ef", boxShadow: 3 }}>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Add New Courier
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField label="Sender Address" fullWidth />
        <TextField label="Receiver Address" fullWidth />
        <TextField label="Weight (kg)" fullWidth />
        <TextField label="Region ID" fullWidth />

        <Button
          sx={{ bgcolor: "#111", color: "#fff" }}
          variant="contained"
          size="large"
        >
          Create Courier
        </Button>
      </Box>
    </Box>
  );
}
