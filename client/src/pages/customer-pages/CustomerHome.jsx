import { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Container,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import {
  MyLocationRounded,
  SearchRounded,
  TuneRounded,
  ViewListRounded,
  MapOutlined,
  SearchOffRounded,
  RestartAltRounded,
} from '@mui/icons-material';
import ServiceCard from '../../components/ServiceCard';
import ServiceMap from '../../components/ServiceMap';
import { SERVICES, SERVICE_TYPES } from '../../data/services';

export default function CustomerHome() {
  const [radius, setRadius] = useState(10);
  const [type, setType] = useState(''); // '' = All
  const [search, setSearch] = useState('');
  const [view, setView] = useState('list'); // mobile par list/map toggle

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const matchesRadius = s.distance <= radius;
      const matchesType = !type || s.type === type;
      const matchesSearch =
        !query ||
        s.name?.toLowerCase().includes(query) ||
        s.address?.toLowerCase().includes(query) ||
        s.ownerName?.toLowerCase().includes(query);
      return matchesRadius && matchesType && matchesSearch;
    });
  }, [radius, type, search]);

  const chips = [
    { value: '', label: 'All Services' },
    ...Object.entries(SERVICE_TYPES).map(([value, t]) => ({
      value,
      label: `${t.icon} ${t.chipLabel}`,
    })),
  ];

  const handleResetFilters = () => {
    setRadius(10);
    setType('');
    setSearch('');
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
        {/* TOP HEADER & RADIUS CONTROL BAR */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3 },
            mb: 3,
            borderRadius: 3.5,
            border: '1px solid var(--color-border, #E2E8F0)',
            bgcolor: 'var(--color-surface, #FFFFFF)',
            display: 'flex',
            flexDirection: 'column',
            gap: 2.5,
          }}
        >
          {/* Row 1: Title + Radius Selector */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'flex-start', md: 'center' },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box>
              <Typography
                variant="h5"
                fontWeight={800}
                sx={{ color: 'var(--color-text-primary, #0F172A)', letterSpacing: '-0.01em' }}
              >
                Explore Nearby EV Services
              </Typography>
              <Typography variant="body2" sx={{ color: 'var(--color-text-secondary, #64748B)', mt: 0.3 }}>
                Find charging stations, workshops, and emergency support near you
              </Typography>
            </Box>

            {/* Location Radius Pill */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 1.2,
                px: 2,
                py: 1,
                borderRadius: 2.5,
                bgcolor: 'rgba(15, 118, 110, 0.06)',
                border: '1px solid rgba(15, 118, 110, 0.2)',
              }}
            >
              <MyLocationRounded sx={{ color: 'var(--color-primary, #0F766E)', fontSize: 20 }} />
              <Typography
                variant="body2"
                fontWeight={600}
                sx={{ color: 'var(--color-text-primary, #0F172A)' }}
              >
                Within
              </Typography>
              <Select
                size="small"
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                inputProps={{ 'aria-label': 'Radius' }}
                sx={{
                  bgcolor: 'var(--color-surface, #FFFFFF)',
                  minWidth: 96,
                  height: 34,
                  borderRadius: 2,
                  fontWeight: 700,
                  color: 'var(--color-primary, #0F766E)',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'var(--color-border, #E2E8F0)',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'var(--color-primary, #0F766E)',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'var(--color-primary, #0F766E)',
                  },
                }}
              >
                <MenuItem value={5}>5 km</MenuItem>
                <MenuItem value={10}>10 km</MenuItem>
                <MenuItem value={20}>20 km</MenuItem>
              </Select>
              <Typography variant="body2" sx={{ color: 'var(--color-text-secondary, #64748B)' }}>
                of your location
              </Typography>
            </Box>
          </Box>

          {/* Row 2: Search Input + Category Filter Chips */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'stretch', md: 'center' },
              justifyContent: 'space-between',
              gap: 2,
              pt: 2,
              borderTop: '1px solid var(--color-border, #E2E8F0)',
            }}
          >
            {/* Type Filter Chips */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 1,
              }}
            >
              <TuneRounded sx={{ color: 'var(--color-text-secondary, #64748B)', fontSize: 20, mr: 0.5 }} />
              {chips.map((c) => {
                const isSelected = type === c.value;
                return (
                  <Chip
                    key={c.value}
                    label={c.label}
                    clickable
                    onClick={() => setType(c.value)}
                    sx={{
                      fontWeight: 600,
                      borderRadius: 2,
                      px: 0.5,
                      transition: 'all 0.2s ease',
                      bgcolor: isSelected
                        ? 'var(--color-primary, #0F766E)'
                        : 'var(--color-background, #F8FAFC)',
                      color: isSelected ? '#FFFFFF' : 'var(--color-text-primary, #0F172A)',
                      border: '1px solid',
                      borderColor: isSelected
                        ? 'var(--color-primary, #0F766E)'
                        : 'var(--color-border, #E2E8F0)',
                      '&:hover': {
                        bgcolor: isSelected
                          ? 'var(--color-primary-hover, #115E59)'
                          : 'rgba(15, 118, 110, 0.08)',
                        borderColor: 'var(--color-primary, #0F766E)',
                      },
                    }}
                  />
                );
              })}
            </Box>

            {/* Quick Search Box */}
            <TextField
              size="small"
              placeholder="Search station or area..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRounded fontSize="small" sx={{ color: 'var(--color-text-secondary, #64748B)' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                minWidth: { xs: '100%', md: 250 },
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2.5,
                  bgcolor: 'var(--color-background, #F8FAFC)',
                  '& fieldset': { borderColor: 'var(--color-border, #E2E8F0)' },
                  '&:hover fieldset': { borderColor: 'var(--color-primary, #0F766E)' },
                  '&.Mui-focused fieldset': { borderColor: 'var(--color-primary, #0F766E)' },
                },
              }}
            />
          </Box>
        </Paper>

        {/* MOBILE VIEW TOGGLE (List vs Map) */}
        <ToggleButtonGroup
          exclusive
          size="small"
          value={view}
          onChange={(_, v) => v && setView(v)}
          sx={{
            display: { xs: 'flex', md: 'none' },
            mb: 2.5,
            bgcolor: 'var(--color-surface, #FFFFFF)',
            border: '1px solid var(--color-border, #E2E8F0)',
            p: 0.5,
            borderRadius: 2.5,
            '& .MuiToggleButton-root': {
              flex: 1,
              border: 'none',
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 600,
              gap: 0.8,
              color: 'var(--color-text-secondary, #64748B)',
              '&.Mui-selected': {
                bgcolor: 'var(--color-primary, #0F766E)',
                color: '#FFFFFF',
                '&:hover': { bgcolor: 'var(--color-primary-hover, #115E59)' },
              },
            },
          }}
        >
          <ToggleButton value="list">
            <ViewListRounded fontSize="small" />
            List ({filtered.length})
          </ToggleButton>
          <ToggleButton value="map">
            <MapOutlined fontSize="small" />
            Map View
          </ToggleButton>
        </ToggleButtonGroup>

        {/* MAIN SPLIT LAYOUT: SERVICE LIST + STICKY MAP (Flexbox) */}
        <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>
          {/* LEFT COLUMN: Service Cards List */}
          <Box
            component="section"
            sx={{
              flex: 1,
              minWidth: 0,
              display: { xs: view === 'list' ? 'flex' : 'none', md: 'flex' },
              flexDirection: 'column',
              gap: 2,
            }}
          >
            {/* Results Counter Header */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                px: 0.5,
              }}
            >
              <Typography
                variant="body2"
                fontWeight={600}
                sx={{ color: 'var(--color-text-secondary, #64748B)' }}
              >
                Showing{' '}
                <Box component="span" sx={{ color: 'var(--color-primary, #0F766E)', fontWeight: 800 }}>
                  {filtered.length}
                </Box>{' '}
                {filtered.length === 1 ? 'service' : 'services'} within {radius} km
              </Typography>

              {(type || search || radius !== 10) && (
                <Button
                  size="small"
                  startIcon={<RestartAltRounded fontSize="small" />}
                  onClick={handleResetFilters}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    color: 'var(--color-primary, #0F766E)',
                  }}
                >
                  Reset filters
                </Button>
              )}
            </Box>

            {/* Cards or Empty State */}
            {filtered.length > 0 ? (
              filtered.map((s) => <ServiceCard key={s.id} service={s} />)
            ) : (
              <Paper
                elevation={0}
                sx={{
                  p: 5,
                  borderRadius: 3.5,
                  border: '1px dashed var(--color-border, #E2E8F0)',
                  bgcolor: 'var(--color-surface, #FFFFFF)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: 1.5,
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    bgcolor: 'var(--color-background, #F8FAFC)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SearchOffRounded sx={{ fontSize: 30, color: 'var(--color-text-secondary, #64748B)' }} />
                </Box>
                <Typography variant="h6" fontWeight={700} sx={{ color: 'var(--color-text-primary, #0F172A)' }}>
                  No services found nearby
                </Typography>
                <Typography variant="body2" sx={{ color: 'var(--color-text-secondary, #64748B)', maxWidth: 340 }}>
                  Is radius ya category mein koi service maujood nahi hai. Radius barhayein ya filters reset karein.
                </Typography>
                <Button
                  variant="contained"
                  onClick={handleResetFilters}
                  sx={{
                    mt: 1,
                    borderRadius: 2.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    bgcolor: 'var(--color-primary, #0F766E)',
                    '&:hover': { bgcolor: 'var(--color-primary-hover, #115E59)' },
                  }}
                >
                  Show All Within 10 km
                </Button>
              </Paper>
            )}
          </Box>

          {/* RIGHT COLUMN: Sticky Map Container */}
          <Box
            sx={{
              flex: 1.15,
              minWidth: 0,
              display: { xs: view === 'map' ? 'block' : 'none', md: 'block' },
              position: { md: 'sticky' },
              top: { md: 88 },
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: 1.5,
                borderRadius: 3.5,
                border: '1px solid var(--color-border, #E2E8F0)',
                bgcolor: 'var(--color-surface, #FFFFFF)',
                boxShadow: '0 8px 24px -6px rgba(15, 23, 42, 0.06)',
                overflow: 'hidden',
              }}
            >
              {/* key = view badalne par map sahi size ke saath dobara draw hoga */}
              <ServiceMap key={view} services={filtered} height={540} />
            </Paper>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}