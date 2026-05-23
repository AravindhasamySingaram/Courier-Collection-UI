import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function TrackingPage() {
  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 5, borderRadius: 2, p: 3, bgcolor: "#f4f3ef", boxShadow: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Track Your Courier
      </Typography>

      <Box sx={{ display: "flex", gap: 2 }}>
        <TextField label="Tracking ID" fullWidth />
        <TextField label="Captcha" />
        <Button sx={{ bgcolor: "#111", color: "#fff" }} variant="contained">
          Track
        </Button>
      </Box>

      <Paper sx={{ mt: 3, p: 2 }} >
        <Typography>Status: In Transit</Typography>
        <Typography>Region: Chennai Hub</Typography>
        <Typography>Bag Info: BAG-22</Typography>
      </Paper>
    </Box>
  );
}
