import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Paper, Chip } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WarningIcon from '@mui/icons-material/Warning';
import PublicIcon from '@mui/icons-material/Public';

export const DashboardPage = ({ crimes, userRole, onPageChange, currentUser }) => {
  let displayCrimes = crimes;
  
  if (userRole === 'user' && currentUser?.email) {
    displayCrimes = crimes.filter(c => c.addedBy === currentUser.email);
  }

  const totalCases = displayCrimes.length;
  const openCases = displayCrimes.filter((c) => c.status === 'Open').length;
  const highSeverityCases = displayCrimes.filter((c) => c.severity === 'High').length;
  const closedCases = displayCrimes.filter((c) => c.status === 'Closed').length;

  const recentCases = [...displayCrimes].sort((a, b) => new Date(b.reportDate) - new Date(a.reportDate)).slice(0, 5);

  const StatBox = ({ icon: Icon, label, value, color }) => (
    <Card sx={{
      background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
      color: 'white',
      borderRadius: 2,
    }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
              {label}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              {value}
            </Typography>
          </Box>
          <Icon sx={{ fontSize: 40, opacity: 0.3 }} />
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatBox icon={PublicIcon} label="Total Cases" value={totalCases} color="#667eea" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatBox icon={TrendingUpIcon} label="Open Cases" value={openCases} color="#ff9800" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatBox icon={WarningIcon} label="High Severity" value={highSeverityCases} color="#f44336" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatBox icon={TrendingUpIcon} label="Closed Cases" value={closedCases} color="#4caf50" />
        </Grid>
      </Grid>

      <Paper sx={{ p: 3, mb: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', borderRadius: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
          Welcome to Digital Crime Management Portal
        </Typography>
        <Typography variant="body1" sx={{ mb: 2, opacity: 0.9 }}>
          This system helps law enforcement agencies manage crime reports, track investigations, and analyze crime patterns effectively.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            sx={{ bgcolor: 'white', color: '#667eea', fontSize: '0.9rem' }}
            onClick={() => onPageChange && onPageChange('crimes')}
          >
            View All Cases
          </Button>
          <Button
            variant="outlined"
            sx={{ borderColor: 'white', color: 'white', fontSize: '0.9rem' }}
            onClick={() => onPageChange && onPageChange('add-crime')}
          >
            Add New Report
          </Button>
        </Box>
      </Paper>

      <Card sx={{ borderRadius: 2 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Recent Crime Reports
          </Typography>

          {recentCases.length > 0 ? (
            recentCases.map((crime, idx) => (
              <Box key={idx} sx={{
                mb: idx !== recentCases.length - 1 ? 2 : 0,
                pb: idx !== recentCases.length - 1 ? 2 : 0,
                borderBottom: idx !== recentCases.length - 1 ? '1px solid #e0e0e0' : 'none',
              }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {crime.caseType} - {crime.caseNumber}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                      Victim: {crime.victimName} | Location: {crime.location}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Chip
                      label={crime.severity}
                      size="small"
                      color={crime.severity === 'High' ? 'error' : crime.severity === 'Medium' ? 'warning' : 'success'}
                    />
                    <Chip
                      label={crime.status}
                      size="small"
                      variant="outlined"
                      color={crime.status === 'Open' ? 'warning' : crime.status === 'Closed' ? 'success' : 'info'}
                    />
                  </Box>
                </Box>
                <Typography variant="caption" color="textSecondary">
                  Reported: {new Date(crime.reportDate).toLocaleDateString()} | Officer: {crime.investigatingOfficer}
                </Typography>
              </Box>
            ))
          ) : (
            <Typography variant="body2" color="textSecondary">
              No recent cases
            </Typography>
          )}
        </CardContent>
      </Card>

      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Button
            fullWidth
            variant="contained"
            sx={{ py: 1.5, backgroundColor: '#667eea' }}
            onClick={() => onPageChange && onPageChange('add-crime')}
          >
            📋 Add Crime
          </Button>
        </Grid>

        {userRole === 'admin' ? (
          <>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                sx={{ py: 1.5 }}
                onClick={() => onPageChange && onPageChange('analytics')}
              >
                📊 View Analytics
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                sx={{ py: 1.5 }}
                onClick={() => onPageChange && onPageChange('suspects')}
              >
                👥 Manage Suspects
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                sx={{ py: 1.5 }}
                onClick={() => onPageChange && onPageChange('settings')}
              >
                ⚙️ Settings
              </Button>
            </Grid>
          </>
        ) : (
          <>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                sx={{ py: 1.5 }}
                onClick={() => onPageChange && onPageChange('my-crimes')}
              >
                📋 My Crimes
              </Button>
            </Grid>
          </>
        )}
      </Grid>
    </Box>
  );
};
