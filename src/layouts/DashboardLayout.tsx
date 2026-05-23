import { Outlet, Link } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  CssBaseline,
} from "@mui/material";

const drawerWidth = 270;

export default function DashboardLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      {/* <CssBaseline /> */}

      {/* Top AppBar */}
      {/* <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          <Typography variant="h6">Courier Admin</Typography>
        </Toolbar>
      </AppBar> */}

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: "#111",
            color: "#fff",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Courier Admin
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.6 }}>
            Operations
          </Typography>
        </Box>

        <List>
          <ListItemButton selected component={Link} to="/dashboard">
            <ListItemText primary="Dashboard" />
          </ListItemButton>

          <ListItemButton component={Link} to="/add-courier">
            <ListItemText primary="Add Courier" />
          </ListItemButton>

          <ListItemButton component={Link} to="/track">
            <ListItemText primary="Track Package" />
          </ListItemButton>
        </List>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
        //   p: 3,
          //   width: `calc(100% - ${drawerWidth}px)`,
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
