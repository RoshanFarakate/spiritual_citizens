import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MenuIcon from "@mui/icons-material/Menu";
import NavBarLogo from "../assets/home_images/navbar_logo.png";
import { useNavigate } from "react-router-dom";

const navItems = ["Home", "About", "Offerings", "Testimonials", "Contact"];

export default function Navbar() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const navigate = useNavigate();
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // ✅ Smooth scroll handler
  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "transparent",
          boxShadow: "none",
          zIndex: 1300,
        }}
      >
        <Box
          sx={{
            backgroundColor: "whitesmoke",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            px: { xs: 2, sm: 4, md: 6 },
            width: "100%",
          }}
        >
          <Toolbar disableGutters>
            {/* Left: Logo */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <img
                src={NavBarLogo}
                alt="Spiritual Citizens"
                style={{ height: "40px", cursor: "pointer" }}
                onClick={() => {
                  navigate("/");
                  handleScroll("home");
                }}

              />
            </Box>

            <Box sx={{ flexGrow: 1 }} />

            {/* ✅ Desktop Nav */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 2,
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              {navItems.map((item) => (
                <Button
                  key={item}
                  onClick={() => {
                    handleMenuClose();
                    handleScroll(item.toLowerCase()); // 👈 Scroll based on id
                  }}
                  sx={{
                    color: "hsla(0, 43%, 3%, 1)",
                    fontWeight: 500,
                    textTransform: "none",
                  }}
                >
                  {item}
                </Button>
              ))}
            </Box>

            {/* ✅ Mobile Nav */}
            <Box sx={{ display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                edge="end"
                color="inherit"
                aria-label="menu"
                onClick={handleMenuOpen}
              >
                <MenuIcon sx={{ color: "hsla(0, 43%, 3%, 1)" }} />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                keepMounted
                sx={{
                  "& .MuiPaper-root": {
                    backgroundColor: "#fff",
                    color: "#000",
                  },
                }}
              >
                {navItems.map((item) => (
                  <MenuItem
                    key={item}
                    onClick={() => {
                      handleMenuClose();
                      handleScroll(item.toLowerCase());
                    }}
                  >
                    {item}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Toolbar>
        </Box>
      </AppBar>

      {/* Spacer to prevent overlap */}
      <Toolbar />
    </>
  );
}
