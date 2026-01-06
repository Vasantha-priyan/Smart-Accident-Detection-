import React from 'react'
import { Box, Typography } from '@mui/material'

const AlertDetailPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Alert Details
      </Typography>
      <Typography variant="body1" color="text.secondary">
        This page will be implemented in subsequent tasks.
      </Typography>
    </Box>
  )
}

export default AlertDetailPage