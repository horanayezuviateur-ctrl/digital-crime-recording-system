import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, Switch, FormControlLabel, Divider, Grid, Button } from '@mui/material';

export const SettingsPage = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    autoBackup: true,
    twoFactorAuth: false,
    dataExport: false,
  });

  const handleSettingChange = (key) => {
    setSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  const handleSaveSettings = () => {
    alert('Settings saved successfully!');
    localStorage.setItem('appSettings', JSON.stringify(settings));
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        System Settings
      </Typography>

      
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Notification Settings
          </Typography>
          <FormControlLabel
            control={
              <Switch
                checked={settings.emailNotifications}
                onChange={() => handleSettingChange('emailNotifications')}
              />
            }
            label="Email Notifications"
          />
          <FormControlLabel
            control={
              <Switch
                checked={settings.smsNotifications}
                onChange={() => handleSettingChange('smsNotifications')}
              />
            }
            label="SMS Notifications"
          />
        </CardContent>
      </Card>

      
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Security Settings
          </Typography>
          <FormControlLabel
            control={
              <Switch
                checked={settings.twoFactorAuth}
                onChange={() => handleSettingChange('twoFactorAuth')}
              />
            }
            label="Two-Factor Authentication"
          />
        </CardContent>
      </Card>

      
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Data Management
          </Typography>
          <FormControlLabel
            control={
              <Switch
                checked={settings.autoBackup}
                onChange={() => handleSettingChange('autoBackup')}
              />
            }
            label="Auto Backup (Daily)"
          />
          <Divider sx={{ my: 2 }} />
          <Grid container spacing={2}>
            <Grid item>
              <Button variant="outlined">
                Export Data
              </Button>
            </Grid>
            <Grid item>
              <Button variant="outlined" color="warning">
                Clear Cache
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            About
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
            <strong>Application:</strong> Digital Crime Management Portal
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
            <strong>Version:</strong> 1.0.0
          </Typography>
          <Typography variant="body2" color="textSecondary">
            <strong>Last Updated:</strong> April 13, 2026
          </Typography>
        </CardContent>
      </Card>

      
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button variant="contained" size="large" onClick={handleSaveSettings}>
          Save Settings
        </Button>
        <Button variant="outlined" size="large">
          Reset to Default
        </Button>
      </Box>
    </Box>
  );
};
