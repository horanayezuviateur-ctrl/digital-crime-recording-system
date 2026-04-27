import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
} from '@mui/material';
import '../styles/form.scss';
import {
  validateEmail,
  validatePhone,
  validateRequiredFields,
  validateFileType,
  validateFileSize,
} from '../utils/validation';

export const AddCrimePage = ({ onCrimeAdded }) => {
  const [formData, setFormData] = useState({
    caseNumber: '',
    caseType: 'Stealing',
    severity: 'Low',
    status: 'Open',
    location: '',
    victimName: '',
    victimPhone: '',
    victimEmail: '',
    investigatingOfficer: '',
    description: '',
    suspectName: '',
    suspectAge: '',
  });

  const [errors, setErrors] = useState({});
  const [evidence, setEvidence] = useState([]);

  const caseTypes = ['Stealing', 'Fighting', 'Break-in', 'Scam', 'Damage', 'Other'];
  const severities = ['Low', 'Medium', 'High'];
  const statuses = ['Open', 'In Progress', 'Under Review', 'Closed'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const newErrors = {};
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf', 'video/mp4'];
    let validFiles = [];

    // Validate files
    files.forEach((file) => {
      if (!validateFileType(file, allowedTypes)) {
        newErrors.fileType = 'File type not allowed. Use JPG, PNG, PDF, or MP4.';
      }
      if (!validateFileSize(file, 50)) {
        newErrors.fileSize = 'File size exceeds 50MB limit.';
      }
    });

    if (Object.keys(newErrors).length === 0) {
      // Read files as data URLs
      const fileReaders = files.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (event) => {
            resolve({
              id: Date.now() + Math.random(),
              name: file.name,
              type: file.type,
              size: `${(file.size / 1024 / 1024).toFixed(2)}MB`,
              dataUrl: event.target.result,
            });
          };
          reader.readAsDataURL(file);
        });
      });
      Promise.all(fileReaders).then((newEvidence) => {
        setEvidence((prev) => [...prev, ...newEvidence]);
      });
    } else {
      setErrors(newErrors);
    }
  };

  const removeEvidence = (id) => {
    setEvidence(evidence.filter((e) => e.id !== id));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validateRequiredFields(formData, ['victimName', 'location', 'description'])) {
      newErrors.required = 'All required fields must be filled.';
    }

    if (formData.victimPhone && !validatePhone(formData.victimPhone)) {
      newErrors.phone = 'Phone number must be 10-15 digits.';
    }

    if (formData.victimEmail && !validateEmail(formData.victimEmail)) {
      newErrors.email = 'Invalid email format.';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newCrime = {
      id: Date.now(),
      reportDate: new Date().toISOString().split('T')[0],
      caseNumber: `CASE-2026-${String(Date.now()).slice(-3)}`,
      ...formData,
      evidence: evidence,
      suspects: formData.suspectName ? [{
        id: 1,
        name: formData.suspectName,
        age: parseInt(formData.suspectAge) || 0,
        status: 'Active'
      }] : [],
      timeline: [{ date: new Date().toISOString().split('T')[0], event: 'Report Filed' }],
      resolutionRate: 0,
    };

    if (onCrimeAdded) {
      onCrimeAdded(newCrime);
    }

    alert('Crime report submitted successfully!');
    setFormData({
      caseNumber: '',
      caseType: 'Stealing',
      severity: 'Low',
      status: 'Open',
      location: '',
      victimName: '',
      victimPhone: '',
      victimEmail: '',
      investigatingOfficer: '',
      description: '',
      suspectName: '',
      suspectAge: '',
    });
    setEvidence([]);
    setErrors({});
  };

  const handleReset = () => {
    setFormData({
      caseNumber: '',
      caseType: 'Stealing',
      severity: 'Low',
      status: 'Open',
      location: '',
      victimName: '',
      victimPhone: '',
      victimEmail: '',
      investigatingOfficer: '',
      description: '',
      suspectName: '',
      suspectAge: '',
    });
    setEvidence([]);
    setErrors({});
  };

  return (
    <Box className="form-container">
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Register New Crime Report
      </Typography>

      <form onSubmit={handleSubmit}>
        {errors.required && (
          <Box sx={{ mb: 2, p: 1, bgcolor: '#ffebee', color: '#c62828', borderRadius: 1 }}>
            {errors.required}
          </Box>
        )}

        
        <Box className="form-section">
          <Typography variant="h6" sx={{ mb: 2 }}>
            Crime Information
          </Typography>
          <Box className="form-row">
            <Box className="form-group">
              <label htmlFor="caseType">Case Type *</label>
              <Select
                id="caseType"
                name="caseType"
                value={formData.caseType}
                onChange={handleChange}
              >
                {caseTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </Box>
            <Box className="form-group">
              <label htmlFor="severity">Severity *</label>
              <Select
                id="severity"
                name="severity"
                value={formData.severity}
                onChange={handleChange}
              >
                {severities.map((sev) => (
                  <MenuItem key={sev} value={sev}>
                    {sev}
                  </MenuItem>
                ))}
              </Select>
            </Box>
            <Box className="form-group">
              <label htmlFor="status">Status *</label>
              <Select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                {statuses.map((stat) => (
                  <MenuItem key={stat} value={stat}>
                    {stat}
                  </MenuItem>
                ))}
              </Select>
            </Box>
          </Box>

          <Box className="form-group" sx={{ mt: 2 }}>
            <label htmlFor="location">Location *</label>
            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter crime location"
              className={errors.location ? 'error' : ''}
            />
          </Box>

          <Box className="form-group" sx={{ mt: 2 }}>
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the incident in detail"
              className={errors.description ? 'error' : ''}
            />
          </Box>
        </Box>

        
        <Box className="form-section">
          <Typography variant="h6" sx={{ mb: 2 }}>
            Victim Information
          </Typography>
          <Box className="form-row">
            <Box className="form-group">
              <label htmlFor="victimName">Victim Name *</label>
              <input
                id="victimName"
                name="victimName"
                type="text"
                value={formData.victimName}
                onChange={handleChange}
                placeholder="Full name"
                className={errors.victimName ? 'error' : ''}
              />
            </Box>
            <Box className="form-group">
              <label htmlFor="victimPhone">Phone Number</label>
              <input
                id="victimPhone"
                name="victimPhone"
                type="text"
                value={formData.victimPhone}
                onChange={handleChange}
                placeholder="10-15 digits"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <div className="error-message">{errors.phone}</div>}
            </Box>
            <Box className="form-group">
              <label htmlFor="victimEmail">Email</label>
              <input
                id="victimEmail"
                name="victimEmail"
                type="email"
                value={formData.victimEmail}
                onChange={handleChange}
                placeholder="email@example.com"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <div className="error-message">{errors.email}</div>}
            </Box>
          </Box>
        </Box>

        
        <Box className="form-section">
          <Typography variant="h6" sx={{ mb: 2 }}>
            Suspect Information (Optional)
          </Typography>
          <Box className="form-row">
            <Box className="form-group">
              <label htmlFor="suspectName">Suspect Name</label>
              <input
                id="suspectName"
                name="suspectName"
                type="text"
                value={formData.suspectName}
                onChange={handleChange}
                placeholder="Suspect name"
              />
            </Box>
            <Box className="form-group">
              <label htmlFor="suspectAge">Age</label>
              <input
                id="suspectAge"
                name="suspectAge"
                type="number"
                value={formData.suspectAge}
                onChange={handleChange}
                placeholder="Age"
              />
            </Box>
            <Box className="form-group">
              <label htmlFor="investigatingOfficer">Investigating Officer</label>
              <input
                id="investigatingOfficer"
                name="investigatingOfficer"
                type="text"
                value={formData.investigatingOfficer}
                onChange={handleChange}
                placeholder="Officer name"
              />
            </Box>
          </Box>
        </Box>

        
        <Box className="form-section">
          <Typography variant="h6" sx={{ mb: 2 }}>
            Evidence Upload (Optional)
          </Typography>
          <label htmlFor="evidence" className="file-upload">
            <div>📁 Click to upload or drag files</div>
            <p className="file-size-limit">Max 50MB per file. Types: JPG, PNG, PDF, MP4</p>
            <input
              id="evidence"
              type="file"
              multiple
              onChange={handleFileUpload}
              accept=".jpg,.jpeg,.png,.pdf,.mp4"
            />
          </label>

          {errors.fileType && <div className="error-message">{errors.fileType}</div>}
          {errors.fileSize && <div className="error-message">{errors.fileSize}</div>}

          {evidence.length > 0 && (
            <Box className="file-preview">
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                Evidence Files ({evidence.length})
              </Typography>
              {evidence.map((file) => (
                <Box key={file.id} className="file-item">
                  <Box className="file-info">
                    <Box className="file-name">{file.name}</Box>
                    <Box className="file-size">{file.size}</Box>
                  </Box>
                  <button type="button" onClick={() => removeEvidence(file.id)}>
                    Remove
                  </button>
                </Box>
              ))}
            </Box>
          )}
        </Box>

        
        <Box className="form-actions">
          <button type="submit" className="submit-btn">
            Submit Report
          </button>
          <button type="button" className="reset-btn" onClick={handleReset}>
            Reset
          </button>
        </Box>
      </form>
    </Box>
  );
};
