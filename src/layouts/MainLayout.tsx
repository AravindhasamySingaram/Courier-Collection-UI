import { Outlet, Link } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
} from "@mui/material";

export default function MainLayout() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5" }} >
      {/* Navbar */}
      <AppBar sx={{ bgcolor: "#111", color: "#fff" }} position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Courier System
          </Typography>

          <Button color="inherit" component={Link} to="/">
            Home
          </Button>

          <Button color="inherit" component={Link} to="/track">
            Track
          </Button>

          <Button color="inherit" component={Link} to="/add-courier">
            Add Courier
          </Button>
        </Toolbar>
      </AppBar>

      {/* Page Content */}
      <Container sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}
