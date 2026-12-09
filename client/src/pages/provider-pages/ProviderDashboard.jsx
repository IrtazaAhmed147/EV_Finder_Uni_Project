import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import DashboardLayout from '../../layouts/DashboardLayout';
import TypeBadge from '../../components/TypeBadge';
import { MY_SERVICES } from '../../data/services';

export default function ProviderDashboard() {
  const [services, setServices] = useState(MY_SERVICES);
  const [deleteId, setDeleteId] = useState(null); // null = modal band

  const confirmDelete = () => {
    // TODO: yahan API call (axios.delete(`/api/services/${deleteId}`))
    setServices((prev) => prev.filter((s) => s.id !== deleteId));
    setDeleteId(null);
  };

  const stats = [
    { icon: '📋', num: services.length, label: 'Total services' },
    { icon: '✅', num: services.filter((s) => s.available).length, label: 'Active' },
    { icon: '⏳', num: 3, label: 'Pending' },
    { icon: '👍', num: 12, label: 'Accepted' },
  ];

  return (
    <DashboardLayout
      title="Dashboard"
      action={
        <Button component={RouterLink} to="/provider/add-service" variant="contained">
          + Add Service
        </Button>
      }
    >
      {/* Stats */}
      <Box component="section" sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        {stats.map((s) => (
          <Paper
            key={s.label}
            variant="outlined"
            sx={{ flex: '1 1 200px', p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: 'action.hover',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
              }}
            >
              {s.icon}
            </Box>
            <Box>
              <Typography variant="h5" fontWeight={700} lineHeight={1.1}>
                {s.num}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {s.label}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>

      {/* My services table */}
      <Typography variant="h6" fontWeight={600} sx={{ mb: 1.5 }}>
        My Services
      </Typography>
      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'action.hover' }}>
              <TableCell>Title</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Available</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {services.map((s) => (
              <TableRow key={s.id} hover>
                <TableCell sx={{ fontWeight: 600 }}>{s.title}</TableCell>
                <TableCell>
                  <TypeBadge type={s.type} />
                </TableCell>
                <TableCell>
                  Rs {s.price.toLocaleString()} {s.unit}
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label={s.available ? 'Yes' : 'No'}
                    color={s.available ? 'success' : 'default'}
                  />
                </TableCell>
                <TableCell align="right">
                  <Button size="small" color="error" variant="outlined" onClick={() => setDeleteId(s.id)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {services.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                  Abhi koi service nahi hai.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Delete modal */}
      <Dialog open={deleteId !== null} onClose={() => setDeleteId(null)} maxWidth="xs" fullWidth>
        <DialogTitle fontWeight={700}>Delete service?</DialogTitle>
        <DialogContent>
          <DialogContentText>Pakka delete karna hai? Ye wapas nahi aayegi.</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button variant="outlined" onClick={() => setDeleteId(null)}>
            Cancel
          </Button>
          <Button variant="contained" color="error" onClick={confirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}
