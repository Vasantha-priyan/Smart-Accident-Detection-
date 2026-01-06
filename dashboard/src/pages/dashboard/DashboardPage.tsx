import React from 'react'
import { Box, Typography, Grid, Card, CardContent, Chip } from '@mui/material'
import { Emergency, People, LocationOn, Timeline } from '@mui/icons-material'

const DashboardPage: React.FC = () => {
  // Mock data for demonstration
  const stats = {
    totalAlerts: 1247,
    activeAlerts: 8,
    resolvedAlerts: 1239,
    averageResponseTime: 4.2,
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Emergency Response Dashboard
      </Typography>
      
      <Typography variant="body1" color="text.secondary" paragraph>
        Real-time monitoring of accident alerts and emergency response coordination
      </Typography>

      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Emergency color="error" />
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.activeAlerts}
                  </Typography>
                  <Typography color="text.secondary">
                    Active Alerts
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Timeline color="primary" />
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.totalAlerts}
                  </Typography>
                  <Typography color="text.secondary">
                    Total Alerts
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <People color="success" />
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.resolvedAlerts}
                  </Typography>
                  <Typography color="text.secondary">
                    Resolved
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <LocationOn color="info" />
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.averageResponseTime}m
                  </Typography>
                  <Typography color="text.secondary">
                    Avg Response
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Alerts */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Alerts
              </Typography>
              
              <Box sx={{ mt: 2 }}>
                {[1, 2, 3].map((alert) => (
                  <Box
                    key={alert}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      py: 2,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle1">
                        Vehicle Accident - Highway 101
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        2 minutes ago • 37.7749, -122.4194
                      </Typography>
                    </Box>
                    <Chip
                      label="High"
                      color="error"
                      size="small"
                    />
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* System Status */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                System Status
              </Typography>
              
              <Box sx={{ mt: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">API Server</Typography>
                  <Chip label="Online" color="success" size="small" />
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Database</Typography>
                  <Chip label="Online" color="success" size="small" />
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">SMS Gateway</Typography>
                  <Chip label="Online" color="success" size="small" />
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Push Notifications</Typography>
                  <Chip label="Online" color="success" size="small" />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default DashboardPage