import React from "react";
import { Box, Typography, Link } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#3b0000",
        color: "#fff",
        py: 3,
        // mt: 6,
         width: "100%",
      }}
    >
      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          px: 2,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Typography variant="body2">
          © {new Date().getFullYear()} <strong>Vivina Event’s</strong>. All rights reserved.
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            "Press & Blog",
            "Patent",
            "Privacy",
            "Terms",
            "Cookies",
            "Contact",
          ].map((item) => (
            <Link
              key={item}
              href="#"
              underline="none"
              sx={{
                color: "#fff",
                fontSize: "14px",
                "&:hover": {
                  textDecoration: "underline",
                },
              }}
            >
              {item}
            </Link>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;