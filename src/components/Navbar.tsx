import * as React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  Button,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import NavBarLogo from "../assets/home_images/navbar_logo.png";
// import { useNavigate } from "react-router-dom";

const navItems = [
  { label: "Home", path: "home" },
  { label: "About", path: "about" },
  { label: "Offerings", path: "offerings" },
  { label: "Gallery", path: "gallery" },
  { label: "Testimonials", path: "testimonials" },
  { label: "Contact", path: "contact" },
];

export default function Navbar() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  // const navigate = useNavigate();
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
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
            {/* Logo */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <img
                src={NavBarLogo}
                alt="Spiritual Citizens"
                style={{ height: "40px", cursor: "pointer" }}
                // onClick={() => {
                //   navigate("/");
                //   handleScroll("home");
                // }}

                onClick={() => scroll.scrollToTop({ smooth: true })}
              />
            </Box>

            <Box sx={{ flexGrow: 1 }} />

            {/* Desktop Nav */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 2,
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              {navItems.map((item) =>
                item.label === "Contact" ? (
                  <Button
                    key={item.label}
                    onClick={() => {
                      scroll.scrollToBottom({ smooth: true, duration: 600 });
                      handleMenuClose();
                    }}
                    sx={{
                      color: "hsla(0, 43%, 3%, 1)",
                      fontWeight: 500,
                      textTransform: "none",
                    }}
                  >
                    {item.label}
                  </Button>
                ) : (
                  <ScrollLink
                    key={item.label}
                    to={item.path}
                    smooth={true}
                    duration={600}
                    offset={-80}
                    onClick={handleMenuClose}
                  >
                    <Button
                      sx={{
                        color: "hsla(0, 43%, 3%, 1)",
                        fontWeight: 500,
                        textTransform: "none",
                      }}
                    >
                      {item.label}
                    </Button>
                  </ScrollLink>
                )
              )}
            </Box>

            {/* Mobile Nav */}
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
                {navItems.map((item) =>
                  item.label === "Contact" ? (
                    <MenuItem
                      key={item.label}
                      onClick={() => {
                        scroll.scrollToBottom({ smooth: true, duration: 600 });
                        handleMenuClose();
                      }}
                    >
                      {item.label}
                    </MenuItem>
                  ) : (
                    <MenuItem key={item.label} onClick={handleMenuClose}>
                      <ScrollLink
                        to={item.path}
                        smooth={true}
                        duration={600}
                        offset={-80}
                      >
                        {item.label}
                      </ScrollLink>
                    </MenuItem>
                  )
                )}
              </Menu>
            </Box>
          </Toolbar>
        </Box>
      </AppBar>

      {/* Spacer */}
      <Toolbar />
    </>
  );
}
