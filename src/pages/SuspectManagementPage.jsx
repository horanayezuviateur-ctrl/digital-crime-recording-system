import React, { useState } from 'react';
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Grid, 
  TextField, 
  Button, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import '../styles/form.scss';

export const SuspectManagementPage = ({ crimes, title = 'Suspect Management', onSuspectStatusUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedSuspect, setSelectedSuspect] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  const allSuspects = crimes.flatMap((crime) =>
    crime.suspects.map((suspect) => ({
      ...suspect,
      caseNumber: crime.caseNumber,
      caseType: crime.caseType,
      victimName: crime.victimName,
      crimeId: crime.id,
    }))
  );

  const filteredSuspects = allSuspects.filter((suspect) => {
    const matchesSearch = suspect.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filterStatus || suspect.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleViewDetails = (suspect) => {
    setSelectedSuspect(suspect);
    setNewStatus(suspect.status);
    setDialogOpen(true);
  };

  const handleStatusChange = () => {
    if (onSuspectStatusUpdate && selectedSuspect) {
      onSuspectStatusUpdate(selectedSuspect.crimeId, selectedSuspect.id, newStatus);
    }
    setDialogOpen(false);
    setSelectedSuspect(null);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedSuspect(null);
  };

  return (
    <Box className="form-container">
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        {title}
      </Typography>

      
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search suspect by name..."
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ flex: 1, minWidth: 200 }}
        />
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            label="Status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <MenuItem value="">All Statuses</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
            <MenuItem value="Arrested">Arrested</MenuItem>
          </Select>
        </FormControl>
      </Box>

      
      {filteredSuspects.length > 0 ? (
        <Grid container spacing={2}>
          {filteredSuspects.map((suspect, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Card sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: 4,
                  transform: 'translateY(-4px)',
                }
              }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    {suspect.name}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                    Age: {suspect.age}
                  </Typography>
                  <Box sx={{
                    display: 'inline-block',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 2,
                    bgcolor: suspect.status === 'Active' ? '#f44336' : suspect.status === 'Arrested' ? '#2196f3' : '#999',
                    color: 'white',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    mb: 2,
                  }}>
                    {suspect.status}
                  </Box>
                  <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 1 }}>
                    Case: {suspect.caseNumber}
                  </Typography>
                  <Typography variant="caption" color="textSecondary" sx={{ display: 'block' }}>
                    Case Type: {suspect.caseType}
                  </Typography>
                  <Typography variant="caption" color="textSecondary" sx={{ display: 'block' }}>
                    Victim: {suspect.victimName}
                  </Typography>
                  <Button
                    fullWidth
                    variant="contained"
                    size="small"
                    sx={{ mt: 2, backgroundColor: '#667eea' }}
                    onClick={() => handleViewDetails(suspect)}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ textAlign: 'center', py: 5 }}>
          <Typography variant="body1" color="textSecondary">
            No suspects found matching your criteria.
          </Typography>
        </Box>
      )}

      
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Suspect Details</DialogTitle>
        <DialogContent>
          {selectedSuspect && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Name
                </Typography>
                <Typography variant="body2">{selectedSuspect.name}</Typography>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Age
                </Typography>
                <Typography variant="body2">{selectedSuspect.age}</Typography>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Description
                </Typography>
                <Typography variant="body2">{selectedSuspect.description}</Typography>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Case Number
                </Typography>
                <Typography variant="body2">{selectedSuspect.caseNumber}</Typography>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Case Type
                </Typography>
                <Typography variant="body2">{selectedSuspect.caseType}</Typography>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Victim
                </Typography>
                <Typography variant="body2">{selectedSuspect.victimName}</Typography>
              </Box>

              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  label="Status"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                  <MenuItem value="Arrested">Arrested</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button
            onClick={handleStatusChange}
            variant="contained"
            sx={{ backgroundColor: '#667eea' }}
          >
            Update Status
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
