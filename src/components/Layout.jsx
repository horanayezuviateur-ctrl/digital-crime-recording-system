import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Box,
  useMediaQuery,
  useTheme,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DescriptionIcon from '@mui/icons-material/Description';
import GroupIcon from '@mui/icons-material/Group';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import '../styles/layout.scss';

export const Sidebar = ({ open, onClose, currentPage, onPageChange }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
    { id: 'crimes', label: 'Crime Records', icon: DescriptionIcon },
    { id: 'add-crime', label: 'Register Crime', icon: DescriptionIcon },
    { id: 'suspects', label: 'Suspect Management', icon: GroupIcon },
    { id: 'analytics', label: 'Analytics', icon: AnalyticsIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  const handleMenuClick = (pageId) => {
    onPageChange(pageId);
    if (isMobile) {
      onClose();
    }
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: 250,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
        },
      }}
    >
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ fontSize: '1.2rem', fontWeight: 600 }}>
          🚔 Police Portal
        </Box>
        {isMobile && (
          <IconButton onClick={onClose} sx={{ color: 'white' }}>
            <CloseIcon />
          </IconButton>
        )}
      </Box>

      <List>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <ListItemButton
              key={item.id}
              onClick={() => handleMenuClick(item.id)}
              sx={{
                color: 'white',
                backgroundColor: currentPage === item.id ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                borderLeft: currentPage === item.id ? '3px solid white' : '3px solid transparent',
                paddingLeft: currentPage === item.id ? 'calc(20px - 3px)' : '20px',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                <Icon />
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
};

export const Header = ({ onMenuClick, darkMode, onThemeChange, currentUser, onLogout }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState(null);

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  const handleLogoutClick = () => {
    handleProfileClose();
    onLogout();
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        p: 2,
        backgroundColor: 'white',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        borderBottom: '1px solid #e0e0e0',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {isMobile && (
          <IconButton onClick={onMenuClick} sx={{ mr: 1 }}>
            <MenuIcon />
          </IconButton>
        )}
        <Box sx={{ fontSize: '1.3rem', fontWeight: 600, color: '#333' }}>
          Digital Crime Management Portal
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <IconButton
          onClick={onThemeChange}
          sx={{ border: '1px solid #ddd', borderRadius: 1 }}
          title={darkMode ? 'Light Mode' : 'Dark Mode'}
        >
          {darkMode ? '☀️' : '🌙'}
        </IconButton>

        
        <Box
          onClick={handleProfileClick}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            cursor: 'pointer',
            p: 1,
            borderRadius: 1,
            '&:hover': {
              backgroundColor: '#f5f5f5',
            },
          }}
        >
          <Avatar
            sx={{
              width: 32,
              height: 32,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontWeight: 600,
            }}
          >
            {getInitials(currentUser?.fullName || 'U')}
          </Avatar>
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#333' }}>
              {currentUser?.fullName}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: '#999',
                textTransform: 'capitalize',
              }}
            >
              {currentUser?.role || 'User'}
            </Typography>
          </Box>
        </Box>

        
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleProfileClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
        >
          <MenuItem disabled>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {currentUser?.fullName}
              </Typography>
              <Typography variant="caption" sx={{ color: '#999' }}>
                {currentUser?.email}
              </Typography>
            </Box>
          </MenuItem>
          <Divider />
          <MenuItem disabled>
            <Typography variant="caption" sx={{ color: '#999', textTransform: 'capitalize' }}>
              Role: {currentUser?.role}
            </Typography>
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogoutClick}>
            <LogoutIcon sx={{ mr: 1, fontSize: 18 }} />
            Logout
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};
