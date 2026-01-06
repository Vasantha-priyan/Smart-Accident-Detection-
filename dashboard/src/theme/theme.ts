import { createTheme, ThemeOptions } from '@mui/material/styles'

// Emergency response color palette
const emergencyColors = {
  red: '#d32f2f',
  orange: '#ff9800',
  yellow: '#ffc107',
  green: '#4caf50',
  blue: '#2196f3',
  purple: '#9c27b0',
  grey: '#757575',
  dark: '#212121',
  light: '#fafafa',
}

// Base theme configuration
const baseTheme: ThemeOptions = {
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
          fontSize: '0.875rem',
          fontWeight: 500,
        },
        containedPrimary: {
          backgroundColor: emergencyColors.blue,
          '&:hover': {
            backgroundColor: '#1976d2',
          },
        },
        containedError: {
          backgroundColor: emergencyColors.red,
          '&:hover': {
            backgroundColor: '#c62828',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: '1px solid rgba(0, 0, 0, 0.12)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          fontSize: '0.75rem',
          fontWeight: 500,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
        standardError: {
          backgroundColor: '#ffebee',
          color: emergencyColors.red,
        },
        standardWarning: {
          backgroundColor: '#fff8e1',
          color: emergencyColors.orange,
        },
        standardSuccess: {
          backgroundColor: '#e8f5e8',
          color: emergencyColors.green,
        },
      },
    },
  },
}

// Light theme
export const lightTheme = createTheme({
  ...baseTheme,
  palette: {
    mode: 'light',
    primary: {
      main: emergencyColors.blue,
      light: '#64b5f6',
      dark: '#1976d2',
      contrastText: '#ffffff',
    },
    secondary: {
      main: emergencyColors.purple,
      light: '#ba68c8',
      dark: '#7b1fa2',
      contrastText: '#ffffff',
    },
    error: {
      main: emergencyColors.red,
      light: '#ef5350',
      dark: '#c62828',
      contrastText: '#ffffff',
    },
    warning: {
      main: emergencyColors.orange,
      light: '#ffb74d',
      dark: '#f57c00',
      contrastText: '#ffffff',
    },
    success: {
      main: emergencyColors.green,
      light: '#66bb6a',
      dark: '#388e3c',
      contrastText: '#ffffff',
    },
    info: {
      main: emergencyColors.blue,
      light: '#64b5f6',
      dark: '#1976d2',
      contrastText: '#ffffff',
    },
    background: {
      default: '#fafafa',
      paper: '#ffffff',
    },
    text: {
      primary: 'rgba(0, 0, 0, 0.87)',
      secondary: 'rgba(0, 0, 0, 0.6)',
      disabled: 'rgba(0, 0, 0, 0.38)',
    },
    divider: 'rgba(0, 0, 0, 0.12)',
  },
})

// Dark theme
export const darkTheme = createTheme({
  ...baseTheme,
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
      light: '#bbdefb',
      dark: '#42a5f5',
      contrastText: '#000000',
    },
    secondary: {
      main: '#ce93d8',
      light: '#f3e5f5',
      dark: '#ab47bc',
      contrastText: '#000000',
    },
    error: {
      main: '#f44336',
      light: '#e57373',
      dark: '#d32f2f',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#ff9800',
      light: '#ffb74d',
      dark: '#f57c00',
      contrastText: '#000000',
    },
    success: {
      main: '#4caf50',
      light: '#81c784',
      dark: '#388e3c',
      contrastText: '#000000',
    },
    info: {
      main: '#2196f3',
      light: '#64b5f6',
      dark: '#1976d2',
      contrastText: '#ffffff',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.7)',
      disabled: 'rgba(255, 255, 255, 0.5)',
    },
    divider: 'rgba(255, 255, 255, 0.12)',
  },
})

// Default theme (light)
export const theme = lightTheme

// Emergency status colors
export const statusColors = {
  critical: emergencyColors.red,
  high: emergencyColors.orange,
  medium: emergencyColors.yellow,
  low: emergencyColors.green,
  resolved: emergencyColors.grey,
  pending: emergencyColors.blue,
  cancelled: emergencyColors.grey,
}

// Alert severity colors
export const severityColors = {
  critical: {
    main: emergencyColors.red,
    light: '#ffcdd2',
    dark: '#b71c1c',
  },
  high: {
    main: emergencyColors.orange,
    light: '#ffe0b2',
    dark: '#e65100',
  },
  medium: {
    main: emergencyColors.yellow,
    light: '#fff9c4',
    dark: '#f57f17',
  },
  low: {
    main: emergencyColors.green,
    light: '#c8e6c9',
    dark: '#2e7d32',
  },
}