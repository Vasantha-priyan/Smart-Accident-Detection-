import React from 'react'
import { Box, CircularProgress, Typography, Fade } from '@mui/material'

interface LoadingScreenProps {
  message?: string
  size?: number
}

/**
 * Full-screen loading component
 * Shows a centered loading spinner with optional message
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  message = 'Loading...',
  size = 40,
}) => {
  return (
    <Fade in timeout={300}>
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
        bgcolor="background.default"
        gap={2}
      >
        <CircularProgress size={size} thickness={4} />
        
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          {message}
        </Typography>
      </Box>
    </Fade>
  )
}