import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Paper,
  Chip,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";

import { Outlet } from "react-router-dom";

export default function Dashboard() {
  return (
    <Box sx={{ display: "flex", bgcolor: "#f5f6f8", minHeight: "100vh" }}>
      {/* MAIN AREA */}
      <Box sx={{ flexGrow: 1, bgcolor: "#f4f3ef" }}>
        {/* TOP BAR */}
        <AppBar
          position="static"
          elevation={0}
          sx={{ bgcolor: "white", color: "black" }}
        >
          <Toolbar>
            <Typography variant="h6">Dashboard</Typography>
          </Toolbar>
        </AppBar>

        <Box sx={{ p: 3 }}>
          {/* TITLE */}
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            Operations Overview
          </Typography>
          <Typography sx={{ color: "gray", mb: 3 }}>
            Thursday, 21 May 2026 · Chennai Region
          </Typography>

          {/* CARDS */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 2,
              mb: 4,
            }}
          >
            <Paper sx={{ p: 2, borderTop: "4px solid orange" }}>
              <Typography>WAITING FOR PICKUP</Typography>
              <Typography variant="h4">12</Typography>
              <Typography sx={{ color: "gray" }}>3 added today</Typography>
            </Paper>

            <Paper sx={{ p: 2, borderTop: "4px solid green" }}>
              <Typography>IN TRANSIT</Typography>
              <Typography variant="h4">34</Typography>
              <Typography sx={{ color: "gray" }}>8 dispatched today</Typography>
            </Paper>

            <Paper sx={{ p: 2, borderTop: "4px solid red" }}>
              <Typography>DELAYED</Typography>
              <Typography variant="h4" color="error">
                3
              </Typography>
              <Typography sx={{ color: "red" }}>Requires attention</Typography>
            </Paper>
          </Box>

          {/* TABLE */}
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Recent Shipments
            </Typography>

            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Tracking ID</TableCell>
                  <TableCell>Sender</TableCell>
                  <TableCell>Receiver</TableCell>
                  <TableCell>Region</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {[
                  [
                    "TRK-8821",
                    "14 Anna Nagar",
                    "22 Adyar St",
                    "CHN-HUB",
                    "In Transit",
                  ],
                  ["TRK-8820", "8 T Nagar", "Coimbatore", "CBE-01", "Pickup"],
                  ["TRK-8819", "Velachery Hub", "Madurai", "MDU-02", "Delayed"],
                  [
                    "TRK-8818",
                    "3 Besant Nagar",
                    "Salem Depot",
                    "SLM-01",
                    "In Transit",
                  ],
                ].map((row, i) => (
                  <TableRow key={i}>
                    <TableCell>{row[0]}</TableCell>
                    <TableCell>{row[1]}</TableCell>
                    <TableCell>{row[2]}</TableCell>
                    <TableCell>{row[3]}</TableCell>
                    <TableCell>
                      <Chip
                        label={row[4]}
                        size="small"
                        color={
                          row[4] === "Delayed"
                            ? "error"
                            : row[4] === "Pickup"
                            ? "warning"
                            : "success"
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Box>

        <Outlet />
      </Box>
    </Box>
  );
}
