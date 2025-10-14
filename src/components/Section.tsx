// import React from "react";
// import { Box, Typography, List, ListItem } from "@mui/material";
// import { motion } from "framer-motion";

// interface SectionProps {
//   logo: string;
//   title: string;
//   points: string[];
// }

// const Section: React.FC<SectionProps> = ({ logo, title, points }) => {
//   return (
//     <Box
//       component={motion.div}
//       sx={{
//         display: "flex",
//         flexDirection: { xs: "column", md: "row" },
//         alignItems: "center",
//         justifyContent: "center",
//         textAlign: { xs: "center", md: "left" },
//         gap: 4,
//         px: { xs: 2, md: 6 },
//         py: { xs: 4, md: 8 },
//       }}
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       viewport={{ once: true }}
//     >
//       {/* Logo */}
//       <Box
//         component="img"
//         src={logo}
//         alt={title}
//         sx={{
//           width: { xs: "150px", md: "220px" },
//           height: "auto",
//           borderRadius: "12px",
//         }}
//       />

//       {/* Text Content */}
//       <Box>
//         <Typography
//           variant="h4"
//           fontWeight={700}
//           gutterBottom
//           sx={{ color: "#222", mb: 2 }}
//         >
//           {title}
//         </Typography>

//         <List sx={{ listStyleType: "disc", pl: { xs: 2, md: 4 } }}>
//           {points.map((point, index) => (
//             <ListItem
//               key={index}
//               sx={{
//                 display: "list-item",
//                 fontSize: { xs: "0.95rem", md: "1rem" },
//                 lineHeight: 1.8,
//                 color: "#555",
//               }}
//             >
//               {point}
//             </ListItem>
//           ))}
//         </List>
//       </Box>
//     </Box>
//   );
// };

// export default Section;
