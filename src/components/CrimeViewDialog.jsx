import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Divider,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import '../styles/dialog.scss';

export const CrimeViewDialog = ({ open, crime, onClose }) => {
  if (!crime) return null;

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return '#f44336';
      case 'Medium': return '#ff9800';
      case 'Low': return '#4caf50';
      default: return '#999';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return '#ff9800';
      case 'In Progress': return '#2196f3';
      case 'Closed': return '#4caf50';
      case 'Under Review': return '#f44336';
      default: return '#999';
    }
  };

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);

  const handlePreview = (evidence) => {
    setPreviewFile(evidence);
    setPreviewOpen(true);
  };

  const handleClosePreview = () => {
    setPreviewOpen(false);
    setPreviewFile(null);
  };

  const renderPreviewContent = (file) => {
    if (!file) return null;
    const type = file.type || '';
    if (type.startsWith('image/')) {
      return <img src={file.url || file.dataUrl} alt={file.name} style={{ maxWidth: '100%', maxHeight: 500 }} />;
    }
    if (type === 'application/pdf') {
      return (
        <iframe
          src={file.url || file.dataUrl}
          title={file.name}
          style={{ width: '100%', height: 500, border: 'none' }}
        />
      );
    }
    if (type.startsWith('text/')) {
      return (
        <iframe
          src={file.url || file.dataUrl}
          title={file.name}
          style={{ width: '100%', height: 300, border: 'none' }}
        />
      );
    }
    return <Typography variant="body2">Preview not available for this file type.</Typography>;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 600, background: '#f5f5f5' }}>
        Crime Report: {crime.caseNumber}
      </DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Report Summary
          </Typography>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="textSecondary">
                Case Type:
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {crime.caseType}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="textSecondary">
                Report Date:
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {new Date(crime.reportDate).toLocaleDateString()}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="textSecondary">
                Severity:
              </Typography>
              <Box sx={{
                display: 'inline-block',
                px: 1.5,
                py: 0.5,
                borderRadius: 2,
                bgcolor: getSeverityColor(crime.severity),
                color: 'white',
                fontSize: '0.85rem',
                fontWeight: 500
              }}>
                {crime.severity}
              </Box>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="textSecondary">
                Status:
              </Typography>
              <Box sx={{
                display: 'inline-block',
                px: 1.5,
                py: 0.5,
                borderRadius: 2,
                bgcolor: getStatusColor(crime.status),
                color: 'white',
                fontSize: '0.85rem',
                fontWeight: 500
              }}>
                {crime.status}
              </Box>
            </Grid>
          </Grid>
          <Typography variant="body2" color="textSecondary" sx={{ mt: 2 }}>
            Description:
          </Typography>
          <Typography variant="body1">{crime.description}</Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Victim Details
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="textSecondary">
                Name:
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {crime.victimName}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="textSecondary">
                Phone:
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {crime.victimPhone}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" color="textSecondary">
                Email:
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {crime.victimEmail}
              </Typography>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Suspect Details
          </Typography>
          {crime.suspects.length > 0 ? (
            crime.suspects.map((suspect, idx) => (
              <Card key={idx} sx={{ mb: 1 }}>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" color="textSecondary">
                        Name:
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {suspect.name}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" color="textSecondary">
                        Age:
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {suspect.age}
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="body2" color="textSecondary">
                        Status:
                      </Typography>
                      <Box sx={{
                        display: 'inline-block',
                        px: 1,
                        py: 0.3,
                        borderRadius: 1,
                        bgcolor: suspect.status === 'Active' ? '#f44336' : '#999',
                        color: 'white',
                        fontSize: '0.8rem'
                      }}>
                        {suspect.status}
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            ))
          ) : (
            <Typography variant="body2" color="textSecondary">
              No suspects found
            </Typography>
          )}
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Location
          </Typography>
          <Typography variant="body1">{crime.location}</Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Evidence Preview
          </Typography>
          {crime.evidence.length > 0 ? (
            crime.evidence.map((evidence, idx) => (
              <Card key={idx} sx={{ mb: 1 }}>
                <CardContent>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {evidence.name}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Type: {evidence.type} | Size: {evidence.size}
                  </Typography>
                  <Button
                    size="small"
                    variant="outlined"
                    sx={{ mt: 1, ml: 1 }}
                    onClick={() => handlePreview(evidence)}
                  >
                    Preview
                  </Button>
                </CardContent>
              </Card>
            ))
          ) : (
            <Typography variant="body2" color="textSecondary">
              No evidence files
            </Typography>
          )}
              {/* File Preview Dialog */}
              <Dialog open={previewOpen} onClose={handleClosePreview} maxWidth="md" fullWidth>
                <DialogTitle>File Preview: {previewFile?.name}</DialogTitle>
                <DialogContent>
                  {renderPreviewContent(previewFile)}
                </DialogContent>
                <DialogActions>
                  <Button onClick={handleClosePreview} variant="contained">Close</Button>
                </DialogActions>
              </Dialog>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Investigation Timeline
          </Typography>
          {crime.timeline.map((event, idx) => (
            <Box key={idx} sx={{ mb: 2, display: 'flex', gap: 2 }}>
              <Box sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: '#667eea',
                mt: 1,
                flexShrink: 0
              }} />
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {event.event}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {new Date(event.date).toLocaleDateString()}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};
