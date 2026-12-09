import { useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Link,
  Paper,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material';
import {
  ArrowBackRounded,
  CheckCircleRounded,
  StarRounded,
  NearMeOutlined,
  LocationOnOutlined,
  PhoneRounded,
  DirectionsRounded,
  BoltRounded,
  StorefrontOutlined,
  InfoOutlined,
} from '@mui/icons-material';
import TypeBadge from '../../components/TypeBadge';
import ServiceMap from '../../components/ServiceMap';
import { SERVICES } from '../../data/services';

export default function ServiceDetails() {
  const { id } = useParams();
  const service = SERVICES.find((s) => String(s.id) === id);

  const [message, setMessage] = useState('');
  const [booked, setBooked] = useState(false);

  if (!service) {
    return (
      <Box
        sx={{
          minHeight: 'calc(100vh - 68px)',
          bgcolor: 'var(--color-background, #F8FAFC)',
          py: 6,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Container maxWidth="sm">
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 3.5,
              border: '1px solid var(--color-border, #E2E8F0)',
              bgcolor: 'var(--color-surface, #FFFFFF)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Typography variant="h6" fontWeight={800}>
              Service nahi mili.
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--color-text-secondary, #64748B)' }}>
              Yeh service shayad remove ho chuki hai ya link invalid hai.
            </Typography>
            <Button
              component={RouterLink}
              to="/services"
              variant="contained"
              startIcon={<ArrowBackRounded />}
              sx={{
                borderRadius: 2.5,
                textTransform: 'none',
                fontWeight: 600,
                bgcolor: 'var(--color-primary, #0F766E)',
                '&:hover': { bgcolor: 'var(--color-primary-hover, #115E59)' },
              }}
            >
              Back to results
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  const handleBook = (e) => {
    e.preventDefault();
    // TODO: yahan API call (axios.post('/api/bookings', { serviceId: service.id, message }))
    setBooked(true);
    setMessage('');
  };

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 68px)',
        bgcolor: 'var(--color-background, #F8FAFC)',
        py: { xs: 3, md: 4 },
      }}
    >
      <Container maxWidth="lg">
        {/* Back Link */}
        <Box sx={{ mb: 2.5 }}>
          <Link
            component={RouterLink}
            to="/services"
            underline="none"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              fontWeight: 700,
              fontSize: '0.9rem',
              color: 'var(--color-text-secondary, #64748B)',
              transition: 'color 0.2s ease',
              '&:hover': { color: 'var(--color-primary, #0F766E)' },
            }}
          >
            <ArrowBackRounded fontSize="small" />
            <span>Back to results</span>
          </Link>
        </Box>

        {/* Main Two-Column Flexbox Layout */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3.5, alignItems: 'flex-start' }}>
          {/* LEFT: Service Info, About, Provider & Map */}
          <Box
            component="section"
            sx={{
              flex: '2 1 440px',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 2.5,
            }}
          >
            {/* Header Card */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                borderRadius: 3.5,
                border: '1px solid var(--color-border, #E2E8F0)',
                bgcolor: 'var(--color-surface, #FFFFFF)',
                display: 'flex',
                flexDirection: 'column',
                gap: 1.5,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                <TypeBadge type={service.type} />
                {service.available && (
                  <Chip
                    icon={<CheckCircleRounded sx={{ fontSize: '16px !important' }} />}
                    size="small"
                    label="Available"
                    sx={{
                      fontWeight: 700,
                      borderRadius: 2,
                      bgcolor: 'rgba(22, 163, 74, 0.1)',
                      color: 'var(--color-success, #16A34A)',
                      border: '1px solid rgba(22, 163, 74, 0.25)',
                      '& .MuiChip-icon': { color: 'var(--color-success, #16A34A)' },
                    }}
                  />
                )}
              </Box>

              <Typography
                variant="h4"
                fontWeight={800}
                sx={{
                  color: 'var(--color-text-primary, #0F172A)',
                  fontSize: { xs: '1.65rem', sm: '2.1rem' },
                  lineHeight: 1.2,
                }}
              >
                {service.title}
              </Typography>

              {/* Quick Meta Row */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, pt: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <NearMeOutlined sx={{ fontSize: 18, color: 'var(--color-primary, #0F766E)' }} />
                  <Typography variant="body2" fontWeight={700} sx={{ color: 'var(--color-primary, #0F766E)' }}>
                    {service.distance} km away
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <StarRounded sx={{ fontSize: 19, color: 'var(--color-accent, #F59E0B)' }} />
                  <Typography variant="body2" fontWeight={700} sx={{ color: 'var(--color-text-primary, #0F172A)' }}>
                    {service.rating}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <LocationOnOutlined sx={{ fontSize: 18, color: 'var(--color-text-secondary, #64748B)' }} />
                  <Typography variant="body2" sx={{ color: 'var(--color-text-secondary, #64748B)' }}>
                    {service.address}
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* About Section */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 3.5,
                border: '1px solid var(--color-border, #E2E8F0)',
                bgcolor: 'var(--color-surface, #FFFFFF)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.2 }}>
                <InfoOutlined sx={{ fontSize: 20, color: 'var(--color-primary, #0F766E)' }} />
                <Typography variant="h6" fontWeight={700}>
                  About
                </Typography>
              </Box>
              <Typography
                variant="body2"
                sx={{ color: 'var(--color-text-secondary, #64748B)', lineHeight: 1.7 }}
              >
                {service.description}
              </Typography>
            </Paper>

            {/* Provider Card */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 3.5,
                border: '1px solid var(--color-border, #E2E8F0)',
                bgcolor: 'var(--color-surface, #FFFFFF)',
                display: 'flex',
                flexDirection: 'column',
                gap: 1.5,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <StorefrontOutlined sx={{ fontSize: 20, color: 'var(--color-primary, #0F766E)' }} />
                <Typography variant="h6" fontWeight={700}>
                  Provider
                </Typography>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {service.provider}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'var(--color-text-secondary, #64748B)' }}>
                    Phone: {service.phone}
                  </Typography>
                </Box>

                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<PhoneRounded fontSize="small" />}
                  href={`tel:${service.phone.replace(/-/g, '')}`}
                  sx={{
                    borderRadius: 2.2,
                    px: 2,
                    py: 0.8,
                    textTransform: 'none',
                    fontWeight: 700,
                    color: 'var(--color-primary, #0F766E)',
                    borderColor: 'var(--color-primary, #0F766E)',
                    '&:hover': {
                      bgcolor: 'rgba(15, 118, 110, 0.08)',
                      borderColor: 'var(--color-primary-hover, #115E59)',
                    },
                  }}
                >
                  Call Provider
                </Button>
              </Box>
            </Paper>

            {/* Location Map Card */}
            <Paper
              elevation={0}
              sx={{
                p: 1.5,
                borderRadius: 3.5,
                border: '1px solid var(--color-border, #E2E8F0)',
                bgcolor: 'var(--color-surface, #FFFFFF)',
              }}
            >
              <ServiceMap services={[service]} height={270} scrollWheelZoom={false} />
            </Paper>
          </Box>

          {/* RIGHT: Sticky Booking & Pricing Card */}
          <Paper
            component="aside"
            elevation={0}
            sx={{
              flex: '1 1 300px',
              maxWidth: { xs: '100%', md: 380 },
              p: { xs: 2.5, sm: 3.5 },
              borderRadius: 3.5,
              border: '1px solid var(--color-border, #E2E8F0)',
              bgcolor: 'var(--color-surface, #FFFFFF)',
              boxShadow: '0 12px 28px -8px rgba(15, 23, 42, 0.06)',
              position: { md: 'sticky' },
              top: { md: 88 },
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <Box>
              <Typography
                variant="caption"
                fontWeight={700}
                sx={{
                  color: 'var(--color-primary, #0F766E)',
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                }}
              >
                INSTANT REQUEST
              </Typography>
              <Typography variant="h6" fontWeight={800} sx={{ mt: 0.3 }}>
                Book this service
              </Typography>
            </Box>

            <Box
              sx={{
                p: 2,
                borderRadius: 2.5,
                bgcolor: 'var(--color-background, #F8FAFC)',
                border: '1px solid var(--color-border, #E2E8F0)',
                display: 'flex',
                alignItems: 'baseline',
                gap: 0.75,
                flexWrap: 'wrap',
              }}
            >
              <Typography
                variant="h5"
                fontWeight={800}
                sx={{ color: 'var(--color-primary, #0F766E)' }}
              >
                Rs {service.price.toLocaleString()}
              </Typography>
              {service.unit && (
                <Typography
                  variant="body2"
                  fontWeight={600}
                  sx={{ color: 'var(--color-text-secondary, #64748B)' }}
                >
                  {service.unit}
                </Typography>
              )}
            </Box>

            <Divider sx={{ borderColor: 'var(--color-border, #E2E8F0)' }} />

            <Box
              component="form"
              onSubmit={handleBook}
              sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
            >
              <TextField
                label="Message (optional)"
                placeholder="Vehicle model, battery level, ya arrival note..."
                multiline
                minRows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2.5,
                    '& fieldset': { borderColor: 'var(--color-border, #E2E8F0)' },
                    '&:hover fieldset': { borderColor: 'var(--color-primary, #0F766E)' },
                    '&.Mui-focused fieldset': { borderColor: 'var(--color-primary, #0F766E)' },
                  },
                  '& .MuiInputLabel-root.Mui-focused': {
                    color: 'var(--color-primary, #0F766E)',
                  },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                startIcon={<BoltRounded />}
                sx={{
                  py: 1.4,
                  borderRadius: 2.5,
                  textTransform: 'none',
                  fontSize: '1rem',
                  fontWeight: 700,
                  bgcolor: 'var(--color-accent, #F59E0B)',
                  color: '#0F172A',
                  boxShadow: '0 6px 16px rgba(245, 158, 11, 0.28)',
                  '&:hover': { bgcolor: '#D97706' },
                }}
              >
                Book Now
              </Button>

              <Button
                variant="outlined"
                fullWidth
                startIcon={<DirectionsRounded />}
                href={`https://www.google.com/maps/dir/?api=1&destination=${service.lat},${service.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  py: 1.2,
                  borderRadius: 2.5,
                  textTransform: 'none',
                  fontWeight: 700,
                  color: 'var(--color-primary, #0F766E)',
                  borderColor: 'var(--color-border, #E2E8F0)',
                  '&:hover': {
                    borderColor: 'var(--color-primary, #0F766E)',
                    bgcolor: 'var(--color-background, #F8FAFC)',
                  },
                }}
              >
                Get Directions
              </Button>
            </Box>
          </Paper>
        </Box>

        <Snackbar
          open={booked}
          autoHideDuration={3000}
          onClose={() => setBooked(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            severity="success"
            variant="filled"
            onClose={() => setBooked(false)}
            sx={{
              bgcolor: 'var(--color-success, #16A34A)',
              fontWeight: 600,
              borderRadius: 2.5,
            }}
          >
            Booking request bhej di gayi!
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}