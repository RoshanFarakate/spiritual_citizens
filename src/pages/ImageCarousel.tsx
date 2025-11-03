import React, { useState, useEffect } from "react";
import { Box } from "@mui/material";

// Import all 15 images
import img1 from "../assets/events/event_one.jpg";
import img2 from "../assets/events/event_two.jpg";
import img3 from "../assets/events/event_three.jpg";
import img4 from "../assets/events/event_four.jpg";
import img5 from "../assets/events/event_five.jpg";
import img6 from "../assets/events/event_six.jpg";
import img7 from "../assets/events/event_seven.jpg";
import img8 from "../assets/events/event_eight.jpg";
import img9 from "../assets/events/event_nine.jpg";
import img10 from "../assets/events/event_ten.jpg";
import img11 from "../assets/events/event_eleven.jpg";
import img12 from "../assets/events/event_twelve.jpg";
import img13 from "../assets/events/event_thirteen.jpg";
import img14 from "../assets/events/event_fourteen.jpg";
import img15 from "../assets/events/event_fifteen.jpg";

// Array of images
const images = [
  img1, img2, img3, img4, img5, img6, img7, img8,
  img9, img10, img11, img12, img13, img14, img15
];

const ImageCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Preload next image for smoother transitions
  useEffect(() => {
    const nextIndex = (current + 1) % images.length;
    const nextImage = new Image();
    nextImage.src = images[nextIndex];
  }, [current]);

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        borderRadius: 0, // square corners
      }}
    >
      {/* Current Image */}
      <Box
        component="img"
        src={images[current]}
        alt={`slide-${current}`}
        loading="lazy" // lazy load for performance
        sx={{
          width: "100%",
          height: {
            xs: "220px", // mobile
            sm: "350px", // tablet
            md: "400px", // laptop
            lg: "550px", // desktop
          },
          objectFit: "cover",
          transition: "0.5s ease-in-out",
          borderRadius: 0, // ensure image edges are square too
        }}
      />

      {/* Navigation Dots */}
      <Box
        sx={{
          position: "absolute",
          bottom: 15,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 1,
          flexWrap: "wrap",
          maxWidth: "80%", // prevent overflow with many dots
          justifyContent: "center",
        }}
      >
        {images.map((_, idx) => (
          <Box
            key={idx}
            onClick={() => setCurrent(idx)}
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: idx === current ? "white" : "gray",
              cursor: "pointer",
              transition: "0.3s",
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default ImageCarousel;

