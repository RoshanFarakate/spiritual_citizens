import React from "react";
import { Box, Typography, Stack, Link, IconButton } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const ContactUs: React.FC = () => {
  return (
    <Box sx={{ backgroundColor: "white", py: 8 }}>
      {/* Title */}
      <Typography
        variant="h4"
        sx={{
          color: "#0d1117",
          fontWeight: 700,
          textAlign: "center",
          fontFamily: "'EB Garamond', serif",
          mb: 6,
        }}
      >
        Contact Us
      </Typography>

      {/* Centered Dark Container */}
      <Box
        sx={{
          maxWidth: "1200px", 
          mx: "auto", 
          backgroundColor: "#0d1117",
          color: "white",
          py: 6,
          px: { xs: 3, md: 8 },
          borderRadius: "24px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)", 
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        {/* Left Side - Contact Info */}
        <Box sx={{ flex: 1, mb: { xs: 4, md: 0 } }}>
          <Stack spacing={2}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <EmailIcon />
              <Typography>info@bhupinderkumar.com</Typography>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1}>
              <PhoneIcon />
              <Typography>+1 5554855 </Typography>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1}>
              <WhatsAppIcon sx={{ color: "#25D366" }} />
              <Typography>
                <Link
                  href="https://wa.me/+1 (732) 971-0980"
                  color="inherit"
                  underline="hover"
                  target="_blank"
                >
                  +1 (732) 971-0980 (Chat with Us)
                </Link>
              </Typography>
            </Stack>

            <Stack direction="row" alignItems="flex-start" spacing={1}>
              <LocationOnIcon />
              <Typography>
                NeyWork city
              </Typography>
            </Stack>
          </Stack>

          {/* Social Media Icons */}
          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <IconButton
              component="a"
              href="https://www.facebook.com/share/17ZFdYJo95/?mibextid=wwXIfr"
              target="_blank"
              sx={{ color: "white" }}
            >
              <FacebookIcon />
            </IconButton>

            <IconButton
              component="a"
              href="https://youtube.com/@spiritualcitizens-nj1mu?si=MUwH0ExmupJzOECU"
              target="_blank"
              sx={{ color: "red" }}
            >
              <YouTubeIcon />
            </IconButton>

            <IconButton
              component="a"
              href="http://linkedin.com/in/bhupinder-kumar-276399169"
              target="_blank"
              sx={{ color: "#0A66C2" }}
            >
              <LinkedInIcon />
            </IconButton>
          </Stack>
        </Box>

        {/* Right Side - Google Map */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <iframe
            title="HABUILD Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.658818028829!2d79.08239177510091!3d21.122746185944753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0b6d02b68b9%3A0x89710a9852dbff7b!2sHabuild%20-%20Online%20Yoga%20Everyday!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: "10px" }}
            loading="lazy"
            allowFullScreen
          ></iframe>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactUs;
