import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';

export const ConfirmationDialog = ({ open, title, message, onConfirm, onCancel, isDanger = false }) => {
  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontSize: '1.2rem', fontWeight: 600 }}>
        {title}
      </DialogTitle>
      <DialogContent>
        {message}
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onCancel} variant="outlined">
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color={isDanger ? 'error' : 'primary'}
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
};
