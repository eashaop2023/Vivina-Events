
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import ExploreIcon from "@mui/icons-material/Explore";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import HistoryIcon from "@mui/icons-material/History";
import SmartphoneIcon from "@mui/icons-material/Smartphone";

const Header = () => {
  const isMobile = useMediaQuery("(max-width:900px)");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDrawer = (state) => () => {
    setOpen(state);
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          width: "100%",
          left: 0,
          background: "linear-gradient(90deg, #3b0000, #5b0000)",
          boxShadow: "none",
        }}
      >
        <Toolbar
          sx={{
            // width: "100%",
            minHeight: "56px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {isMobile && (
              <IconButton color="inherit" onClick={toggleDrawer(true)}>
                <MenuIcon />
              </IconButton>
            )}

            <img src="/logo.png" alt="Vivina Event's" height={32} />
          </Box>

          {!isMobile && (
            <Box sx={{ display: "flex", gap: 2 }}>
              <IconButton color="inherit" title="Home" onClick={() => navigate("/")}><HomeIcon /></IconButton>
              <IconButton color="inherit" title="Discover" onClick={() => navigate("/discover")}><ExploreIcon /></IconButton>
              <IconButton color="inherit" title="Partner" onClick={() => navigate("/partner")}><AutoAwesomeIcon /></IconButton>
              <IconButton color="inherit" title="Our Joueney" onClick={() => navigate("/ourjourney")}><HistoryIcon /></IconButton>
            </Box>
          )}

          {!isMobile && (
            <Box sx={{ display: "flex", gap: 1.5 }}>
              <Button
                variant="outlined"
                startIcon={<SmartphoneIcon />}
                sx={{
                  color: "#fff",
                  borderColor: "#fff",
                  borderRadius: "20px",
                  textTransform: "none",
                }}
              >
                Get App
              </Button>

              <Button
                variant="outlined"
                sx={{
                  color: "#fff",
                  borderColor: "#fff",
                  borderRadius: "20px",
                  textTransform: "none",
                }}
              >
                Contact&apos;s
              </Button>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={open}
        onClose={toggleDrawer(false)}
        transitionDuration={400}
        PaperProps={{
          sx: {
            top: "56px",
            height: "calc(100% - 56px)",
          },
        }}
      >

        <Box sx={{ width: 250, }} onClick={toggleDrawer(false)}>
          <List>
            {[
              { text: "Home", icon: <HomeIcon />, path: "/"},
              {text: "Discover", icon: <ExploreIcon />, path: "/discover" },
              {text: "Partner", icon: <AutoAwesomeIcon />, path: "/partner"  },
              { text: "Our Journey", icon: <HistoryIcon />, path: "/ourjourney" },
            ].map((item) => (
              <ListItem button key={item.text} onClick={() => {navigate(item.path); setOpen(false)}}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>

          <Box sx={{ p: 2 }}>
            <Button fullWidth variant="outlined" startIcon={<SmartphoneIcon />} sx={{ mb: 1 }}>
              Get App
            </Button>
            <Button fullWidth variant="outlined">
              Contact&apos;s
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};
export default Header;






// import React, { useState } from "react";
// import {
//   AppBar,
//   Toolbar,
//   Box,
//   IconButton,
//   Button,
//   Drawer,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   useMediaQuery,
// } from "@mui/material";

// import { useNavigate } from "react-router-dom";

// import MenuIcon from "@mui/icons-material/Menu";
// import HomeIcon from "@mui/icons-material/Home";
// import ExploreIcon from "@mui/icons-material/Explore";
// import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
// import HistoryIcon from "@mui/icons-material/History";
// import SmartphoneIcon from "@mui/icons-material/Smartphone";

// const Header = () => {
//   const isMobile = useMediaQuery("(max-width:900px)");
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();

//   return (
//     <>
//       <AppBar position="fixed"   sx={{
//           width: "100%",
//           left: 0,
//           background: "linear-gradient(90deg, #750d0d, #791313ff)",
//           boxShadow: "none",
//         }}>
//         <Toolbar sx={{
//             // width: "100%",
//             minHeight: "56px",
//             display: "flex",
//             justifyContent: "space-between",
//           }}>
//           <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//             {isMobile && (
//               <IconButton color="inherit" onClick={() => setOpen(true)}>
//                 <MenuIcon />
//               </IconButton>
//             )}
//             <img src="/logo.png" alt="Vivina Event's" height={30} />
//           </Box>

//           {!isMobile && (
//             <Box>
//               <IconButton color="inherit" onClick={() => navigate("/")}>
//                 <HomeIcon />
//               </IconButton>
//               <IconButton color="inherit" onClick={() => navigate("/discover")}>
//                 <ExploreIcon />
//               </IconButton>
//               <IconButton color="inherit" onClick={() => navigate("/partner")}>
//                 <AutoAwesomeIcon />
//               </IconButton>
//               <IconButton color="inherit" onClick={() => navigate("/ourjourney")}>
//                 <HistoryIcon />
//               </IconButton>
//             </Box>
//           )}

//          {!isMobile && (
//                      <Box sx={{ display: "flex", gap: 1.5 }}>
//                        <Button
//                          variant="outlined"
//                          startIcon={<SmartphoneIcon />}
//                          sx={{
//                            color: "#fff",
//                            borderColor: "#fff",
//                            borderRadius: "20px",
//                            textTransform: "none",
//                          }}
//                        >
//                          Get App
//                        </Button>
         
//                        <Button
//                          variant="outlined"
//                          sx={{
//                            color: "#fff",
//                            borderColor: "#fff",
//                            borderRadius: "20px",
//                            textTransform: "none",
//                          }}
//                        >
//                          Contact&apos;s
//                        </Button>
//                      </Box>)}
//         </Toolbar>
//       </AppBar>

//       <Drawer anchor="left" open={open} onClose={() => setOpen(false)}
//          transitionDuration={400}
//         PaperProps={{
//           sx: {
//             top: "56px",
//             height: "calc(100% - 56px)",
//           },
//         }}>
//           <Box sx={{ width: 250, }} >
//         <List>
//           <ListItem button onClick={() => navigate("/")}>
//             <ListItemIcon><HomeIcon /></ListItemIcon>
//             <ListItemText primary="Home" />
//           </ListItem>

//           <ListItem button onClick={() => navigate("/discover")}>
//             <ListItemIcon><ExploreIcon /></ListItemIcon>
//             <ListItemText primary="Discover" />
//           </ListItem>

//           <ListItem button onClick={() => navigate("/partner")}>
//             <ListItemIcon><ExploreIcon /></ListItemIcon>
//             <ListItemText primary="partner" />
//           </ListItem>
//            <ListItem button onClick={() => navigate("/ourjourney")}>
//             <ListItemIcon><ExploreIcon /></ListItemIcon>
//             <ListItemText primary="ourjourney" />
//           </ListItem>
//         </List>
//          <Box sx={{ p: 2 }}>
//                     <Button fullWidth variant="outlined" startIcon={<SmartphoneIcon />} sx={{ mb: 1 }}>
//                       Get App
//                     </Button>
//                     <Button fullWidth variant="outlined">
//                       Contact&apos;s
//                     </Button>
//                   </Box>
//             </Box>
//       </Drawer>
//     </>
//   );
// };

// export default Header;