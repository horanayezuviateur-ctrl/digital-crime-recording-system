import React, { useState } from 'react';
import {
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
} from '@mui/material';
import '../styles/table.scss';

export const TableControls = ({ onSearch, onFilterStatus, onFilterType, caseTypes, statuses }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (value) => {
    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <Box className="table-controls">
      <TextField
        className="search-field"
        placeholder="Search by victim name, case number..."
        variant="outlined"
        size="small"
        value={searchTerm}
        onChange={(e) => handleSearch(e.target.value)}
        sx={{ flex: 1 }}
      />
      <FormControl className="filter-select" size="small">
        <InputLabel>Case Type</InputLabel>
        <Select
          label="Case Type"
          onChange={(e) => onFilterType(e.target.value)}
          defaultValue=""
        >
          <MenuItem value="">All Types</MenuItem>
          {caseTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl className="filter-select" size="small">
        <InputLabel>Status</InputLabel>
        <Select
          label="Status"
          onChange={(e) => onFilterStatus(e.target.value)}
          defaultValue=""
        >
          <MenuItem value="">All Statuses</MenuItem>
          {statuses.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};
