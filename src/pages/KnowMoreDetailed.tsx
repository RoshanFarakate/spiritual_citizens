import React from 'react';
import { Box, Typography } from '@mui/material';

interface KnowMoreDetailedProps {
  videoId: string;
  title?: string;
  paragraphs?: string[];
}

const KnowMoreDetailed: React.FC<KnowMoreDetailedProps> = ({
  videoId,
  title,
  paragraphs = [],
}) => {
  return (
    <Box
      component="section"
      sx={{
        maxWidth: '1400px',
        width: '100%',
        mx: 'auto',
        my: { xs: 5, sm: 7, md: 10 },
        p: { xs: 2.5, sm: 4, md: 6 },
        borderRadius: 3,
        bgcolor: 'background.paper',
        boxShadow: 4,
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: 'stretch', // keeps both sides vertically aligned
        justifyContent: 'space-between',
        gap: { xs: 4, sm: 5, md: 8 },
        transition: 'all 0.3s ease-in-out',
      }}
    >
      {/* Left Side — YouTube Video */}
      <Box
        sx={{
          flex: 1,
          position: 'relative',
          borderRadius: 2,
          overflow: 'hidden',
          boxShadow: 3,
          aspectRatio: '16 / 9',
          minHeight: { xs: 220, sm: 280, md: 360 },
        }}
      >
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none',
          }}
        ></iframe>
      </Box>

      {/* Right Side — Text Content */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          textAlign: { xs: 'center', md: 'left' },
          gap: { xs: 2.5, sm: 3, md: 3.5 },
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            letterSpacing: '-0.02em',
            fontSize: { xs: '1.6rem', sm: '1.8rem', md: '2rem' },
          }}
        >
          {title || 'Self-Discovery Yoga Workshop'}
        </Typography>

        {(paragraphs.length > 0 ? paragraphs : [
          'This self-discovery workshop is designed to help you connect with your inner self and tap into your true potential through yoga and mindfulness.',
        ]).map((p, idx) => (
          <Typography
            key={idx}
            variant="body1"
            sx={{
              color: 'text.secondary',
              lineHeight: 1.9,
              fontSize: { xs: '0.95rem', sm: '1rem', md: '1.05rem' },
            }}
          >
            {p}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};

export default KnowMoreDetailed;
