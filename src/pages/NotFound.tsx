import { Link } from "react-router-dom";

import {
  Box,
  Typography,
  Button,
  Paper,
} from "@mui/material";

export default function NotFound() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 5,
          textAlign: "center",
          borderRadius: 3,
          maxWidth: 500,
          width: "100%",
        }}
      >
        <Typography
          variant="h1"
          color="primary"
          sx={{ fontWeight: "bold" }}
        >
          404
        </Typography>

        <Typography variant="h5" sx={{ mb: 2 }}>
          Page Not Found
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          The page you are looking for does not exist.
        </Typography>

        <Button
          variant="contained"
          component={Link}
          to="/"
        >
          Go Back Home
        </Button>
      </Paper>
    </Box>
  );
}