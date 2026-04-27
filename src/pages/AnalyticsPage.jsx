import React from 'react';
import { Box, Paper, Grid, Card, CardContent, Typography } from '@mui/material';
import {
  CrimeTrendsChart,
  CrimeTypesChart,
  CaseloadChart,
  ResolutionRateChart,
} from '../components/Charts';
import { generateCrimeTrends, generateCrimeStats, generateMonthlyCaseload, calculateResolutionRate } from '../utils/mockData';

export const AnalyticsPage = ({ crimes }) => {
  const crimeTrends = generateCrimeTrends(crimes);
  const crimeStats = generateCrimeStats(crimes);
  const caseload = generateMonthlyCaseload(crimes);
  const resolutionRate = calculateResolutionRate(crimes);

  const totalCases = crimes.length;
  const openCases = crimes.filter((c) => c.status === 'Open').length;
  const closedCases = crimes.filter((c) => c.status === 'Closed').length;
  const inProgressCases = crimes.filter((c) => c.status === 'In Progress').length;

  const StatCard = ({ title, value, color }) => (
    <Card sx={{ background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`, color: 'white' }}>
      <CardContent>
        <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
          {title}
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );

  return (
    <Box>
      
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Cases" value={totalCases} color="#667eea" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Open Cases" value={openCases} color="#ff9800" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="In Progress" value={inProgressCases} color="#2196f3" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Closed Cases" value={closedCases} color="#4caf50" />
        </Grid>
      </Grid>

      
      <CrimeTrendsChart data={crimeTrends} />
      <CrimeTypesChart data={crimeStats} />
      <CaseloadChart data={caseload} />
      <ResolutionRateChart data={parseFloat(resolutionRate)} />
    </Box>
  );
};
