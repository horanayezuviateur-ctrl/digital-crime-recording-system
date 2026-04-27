import React, { useState, useMemo } from 'react';
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TablePagination,
  Chip,
} from '@mui/material';
import { CrimeViewDialog } from '../components/CrimeViewDialog';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import { TableControls } from '../components/TableControls';
import '../styles/table.scss';

export const CrimesPage = ({ crimes, onCrimeUpdated, onCrimeDeleted, title = 'Crime Records' }) => {
  const [selectedCrime, setSelectedCrime] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [crimeToDelete, setCrimeToDelete] = useState(null);

  const [orderBy, setOrderBy] = useState('reportDate');
  const [order, setOrder] = useState('desc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');

  const caseTypes = [...new Set(crimes.map((c) => c.caseType))];
  const statuses = ['Open', 'In Progress', 'Under Review', 'Closed'];

  const filteredCrimes = useMemo(() => {
    return crimes.filter((crime) => {
      const matchesSearch =
        crime.victimName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        crime.caseNumber.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !filterStatus || crime.status === filterStatus;
      const matchesType = !filterType || crime.caseType === filterType;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [crimes, searchTerm, filterStatus, filterType]);

  const sortedCrimes = useMemo(() => {
    const sorted = [...filteredCrimes];
    sorted.sort((a, b) => {
      const aValue = a[orderBy];
      const bValue = b[orderBy];

      if (typeof aValue === 'string') {
        return order === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return order === 'asc' ? aValue - bValue : bValue - aValue;
    });
    return sorted;
  }, [filteredCrimes, order, orderBy]);

  const paginatedCrimes = sortedCrimes.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleViewCrime = (crime) => {
    setSelectedCrime(crime);
    setViewDialogOpen(true);
  };

  const handleDeleteClick = (crime) => {
    setCrimeToDelete(crime);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (crimeToDelete && onCrimeDeleted) {
      onCrimeDeleted(crimeToDelete.id);
    }
    setDeleteDialogOpen(false);
    setCrimeToDelete(null);
  };

  const handleStatusUpdate = (crime, newStatus) => {
    if (onCrimeUpdated) {
      onCrimeUpdated({
        ...crime,
        status: newStatus,
      });
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High':
        return 'error';
      case 'Medium':
        return 'warning';
      case 'Low':
        return 'success';
      default:
        return 'default';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open':
        return 'warning';
      case 'In Progress':
        return 'info';
      case 'Closed':
        return 'success';
      case 'Under Review':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Box className="crimes-table">
      <TableControls
        onSearch={setSearchTerm}
        onFilterStatus={setFilterStatus}
        onFilterType={setFilterType}
        caseTypes={caseTypes}
        statuses={statuses}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'caseNumber'}
                  direction={orderBy === 'caseNumber' ? order : 'asc'}
                  onClick={() => handleSort('caseNumber')}
                >
                  Case #
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'reportDate'}
                  direction={orderBy === 'reportDate' ? order : 'asc'}
                  onClick={() => handleSort('reportDate')}
                >
                  Report Date
                </TableSortLabel>
              </TableCell>
              <TableCell>Victim</TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'caseType'}
                  direction={orderBy === 'caseType' ? order : 'asc'}
                  onClick={() => handleSort('caseType')}
                >
                  Case Type
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'severity'}
                  direction={orderBy === 'severity' ? order : 'asc'}
                  onClick={() => handleSort('severity')}
                >
                  Severity
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'status'}
                  direction={orderBy === 'status' ? order : 'asc'}
                  onClick={() => handleSort('status')}
                >
                  Status
                </TableSortLabel>
              </TableCell>
              <TableCell>Officer</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedCrimes.map((crime) => (
              <TableRow key={crime.id} hover>
                <TableCell sx={{ fontWeight: 500 }}>{crime.caseNumber}</TableCell>
                <TableCell>{new Date(crime.reportDate).toLocaleDateString()}</TableCell>
                <TableCell>{crime.victimName}</TableCell>
                <TableCell>{crime.caseType}</TableCell>
                <TableCell>
                  <Chip label={crime.severity} color={getSeverityColor(crime.severity)} size="small" />
                </TableCell>
                <TableCell>
                  <Chip label={crime.status} color={getStatusColor(crime.status)} size="small" />
                </TableCell>
                <TableCell>{crime.investigatingOfficer}</TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => handleViewCrime(crime)}
                    >
                      View
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleStatusUpdate(crime, 'Closed')}
                      disabled={crime.status === 'Closed'}
                    >
                      Close
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => handleDeleteClick(crime)}
                    >
                      Delete
                    </Button>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={sortedCrimes.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(event, newPage) => setPage(newPage)}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(parseInt(event.target.value, 10));
          setPage(0);
        }}
      />

      <CrimeViewDialog
        open={viewDialogOpen}
        crime={selectedCrime}
        onClose={() => setViewDialogOpen(false)}
      />

      <ConfirmationDialog
        open={deleteDialogOpen}
        title="Delete Crime Report"
        message={`Are you sure you want to delete case ${crimeToDelete?.caseNumber}? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteDialogOpen(false)}
        isDanger={true}
      />
    </Box>
  );
};
