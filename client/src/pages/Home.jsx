import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Chip, Container, Divider, Paper, Typography } from '@mui/material';
import {
  ArrowForwardRounded,
  BoltRounded,
  LocationOnOutlined,
  VerifiedUserOutlined,
  EvStationRounded,
  BuildRounded,
  BatteryChargingFullRounded,
  LocalShippingRounded,
  TireRepairRounded,
} from '@mui/icons-material';
import Navbar from '../components/Navbar';
import { SERVICE_TYPES } from '../data/services';

const navItems = [
  { label: 'Services', href: '#types' },
  { label: 'How it works', href: '#how' },
  { label: 'Login', to: '/login', variant: 'outlined' },
  { label: 'Sign up', to: '/register', variant: 'contained' },
];

const serviceCards = [
  { key: 'charging', title: 'EV Charging', text: 'Find nearby fast-charging stations and power up your EV.' },
  { key: 'repair', title: 'Vehicle Repair', text: 'Get certified diagnostics, repair, and routine maintenance.' },
  { key: 'battery-swap', title: 'Battery Swap', text: 'Replace your depleted battery with a quick, convenient swap.' },
  { key: 'towing', title: 'Emergency Towing', text: '24/7 flatbed roadside assistance when your vehicle needs help.' },
  { key: 'puncture', title: 'Tyre Service', text: 'On-spot tyre puncture repair, replacement, and wheel care.' },
];

const features = [
  {
    icon: <LocationOnOutlined sx={{ fontSize: 28, color: 'var(--color-primary, #0F766E)' }} />,
    title: 'Within 10 km Radius',
    text: 'Apni current location ke 10 km ke andar maujood tamam active services foran dekhein.',
  },
  {
    icon: <BoltRounded sx={{ fontSize: 28, color: 'var(--color-accent, #F59E0B)' }} />,
    title: 'Instant Quick Booking',
    text: 'Bina kisi intezar ke sirf ek click mein apni required service book karein.',
  },
  {
    icon: <VerifiedUserOutlined sx={{ fontSize: 28, color: 'var(--color-success, #16A34A)' }} />,
    title: 'Verified Providers',
    text: 'Har service provider ka phone number, shop address aur rating verified hai.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Create Account',
    text: 'Customer ya service provider ke taur par chand seconds mein account banayein.',
  },
  {
    step: '02',
    title: 'Allow Location',
    text: 'GPS on karein taake nazdeeki stations aur mechanics list aur map par dikhein.',
  },
  {
    step: '03',
    title: 'Book & Go',
    text: 'Apni pasandida service chunein, request bhejein aur foran madad hasil karein.',
  },
];

export default function Home() {
  return (
    <Box
      sx={{
        bgcolor: 'var(--color-background, #F8FAFC)',
        color: 'var(--color-text-primary, #0F172A)',
        fontFamily: 'var(--font-family, "Inter", sans-serif)',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Navbar logoTo="/" items={navItems} />

      {/* HERO SECTION (Flexbox Split Layout) */}
      <Box
        component="header"
        sx={{
          py: { xs: 8, md: 12 },
          color: '#FFFFFF',
          background: 'linear-gradient(135deg, #0F172A 0%, #115E59 55%, #0F766E 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 6,
            }}
          >
            {/* Left Copy */}
            <Box sx={{ flex: 1.2, maxWidth: 640 }}>
              <Chip
                icon={<BoltRounded sx={{ color: '#0F172A !important', fontSize: 18 }} />}
                label="Smart EV Roadside & Station Network"
                sx={{
                  mb: 2.5,
                  bgcolor: 'var(--color-accent, #F59E0B)',
                  color: '#0F172A',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  px: 0.5,
                }}
              />

              <Typography
                variant="h2"
                fontWeight={800}
                sx={{
                  fontSize: { xs: '2.1rem', sm: '2.75rem', md: '3.25rem' },
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                }}
              >
                Apni EV ke liye nazdeeki service,{' '}
                <Box component="span" sx={{ color: '#5EEAD4' }}>
                  10 km ke andar.
                </Box>
              </Typography>

              <Typography
                sx={{
                  mt: 2.5,
                  fontSize: { xs: '1rem', md: '1.15rem' },
                  color: '#CCFBF1',
                  lineHeight: 1.7,
                  maxWidth: 540,
                }}
              >
                Fast charging, expert EV repair, instant battery swap, aur 24/7 emergency towing — sab kuch ek hi platform par.
              </Typography>

              {/* CTA Buttons */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 4 }}>
                <Button
                  component={RouterLink}
                  to="/login"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardRounded />}
                  sx={{
                    py: 1.5,
                    px: 3.5,
                    borderRadius: 2.5,
                    textTransform: 'none',
                    fontWeight: 700,
                    fontSize: '1rem',
                    bgcolor: 'var(--color-accent, #F59E0B)',
                    color: '#0F172A',
                    boxShadow: '0 8px 20px rgba(245, 158, 11, 0.3)',
                    '&:hover': {
                      bgcolor: '#D97706',
                    },
                  }}
                >
                  Find Services
                </Button>

                <Button
                  component={RouterLink}
                  to="/register"
                  variant="outlined"
                  size="large"
                  sx={{
                    py: 1.5,
                    px: 3.5,
                    borderRadius: 2.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: '#FFFFFF',
                    borderColor: 'rgba(255, 255, 255, 0.35)',
                    bgcolor: 'rgba(255, 255, 255, 0.06)',
                    backdropFilter: 'blur(6px)',
                    '&:hover': {
                      borderColor: '#FFFFFF',
                      bgcolor: 'rgba(255, 255, 255, 0.14)',
                    },
                  }}
                >
                  Become a Provider
                </Button>
              </Box>

              {/* Mini Trust Metrics */}
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 4,
                  mt: 5,
                  pt: 3,
                  borderTop: '1px solid rgba(255, 255, 255, 0.15)',
                }}
              >
                <Box>
                  <Typography variant="h5" fontWeight={800} color="#FFFFFF">
                    10 km
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#99F6E4' }}>
                    Hyper-local radius
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight={800} color="#FFFFFF">
                    24/7
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#99F6E4' }}>
                    Emergency assistance
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight={800} color="#FFFFFF">
                    100%
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#99F6E4' }}>
                    Verified service owners
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Right Visual Status Card (Flexbox UI Preview) */}
            <Box
              sx={{
                flex: 0.8,
                width: '100%',
                maxWidth: 420,
                display: { xs: 'none', md: 'flex' },
                flexDirection: 'column',
                gap: 2,
                p: 3,
                borderRadius: 4,
                bgcolor: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="subtitle2" fontWeight={700} color="#CCFBF1">
                  LIVE NEARBY HUBS
                </Typography>
                <Chip
                  label="Active Now"
                  size="small"
                  sx={{ bgcolor: 'var(--color-success, #16A34A)', color: '#fff', fontWeight: 600 }}
                />
              </Box>

              {[
                { icon: <EvStationRounded />, name: 'Fast DC Charger Hub', dist: '1.4 km away', status: 'Available' },
                { icon: <BatteryChargingFullRounded />, name: 'QuickSwap Station #4', dist: '2.8 km away', status: '12 Batteries' },
                { icon: <BuildRounded />, name: 'VoltCare EV Workshop', dist: '4.1 km away', status: 'Open' },
                { icon: <LocalShippingRounded />, name: 'Rapid EV Flatbed Tow', dist: '5.5 km away', status: '15 min ETA' },
              ].map((item) => (
                <Box
                  key={item.name}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    p: 1.8,
                    borderRadius: 2.5,
                    bgcolor: 'rgba(15, 23, 42, 0.55)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        borderRadius: 2,
                        bgcolor: 'rgba(15, 118, 110, 0.5)',
                        color: '#5EEAD4',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography variant="body2" fontWeight={600} color="#FFFFFF">
                        {item.name}
                      </Typography>
                      <Typography variant="caption" color="#94A3B8">
                        {item.dist}
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="caption" fontWeight={700} sx={{ color: 'var(--color-accent, #F59E0B)' }}>
                    {item.status}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* OUR SERVICES SECTION */}
      <Box
        id="types"
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: 'var(--color-surface, #FFFFFF)',
          borderBottom: '1px solid var(--color-border, #E2E8F0)',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: 6 }}>
            <Typography
              variant="overline"
              fontWeight={700}
              sx={{
                letterSpacing: 1.8,
                color: 'var(--color-primary, #0F766E)',
              }}
            >
              OUR SERVICES
            </Typography>
            <Typography
              variant="h4"
              fontWeight={800}
              sx={{ mt: 0.5, color: 'var(--color-text-primary, #0F172A)' }}
            >
              Explore Our EV Services
            </Typography>
            <Typography sx={{ mt: 1.5, color: 'var(--color-text-secondary, #64748B)', lineHeight: 1.6 }}>
              Everything your electric vehicle needs, all in one place. Find reliable services near you and get back on the road.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 3 }}>
            {serviceCards.map((c) => {
              const t = SERVICE_TYPES?.[c.key] || {
                bg: '#CCFBF1',
                color: '#0F766E',
                icon: <TireRepairRounded />,
              };
              return (
                <Paper
                  key={c.key}
                  component={RouterLink}
                  to="/login"
                  elevation={0}
                  sx={{
                    flex: '1 1 210px',
                    maxWidth: { xs: '100%', sm: 260 },
                    p: 3,
                    borderRadius: 3.5,
                    border: '1px solid var(--color-border, #E2E8F0)',
                    bgcolor: 'var(--color-surface, #FFFFFF)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5,
                    textDecoration: 'none',
                    color: 'var(--color-text-primary, #0F172A)',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      borderColor: 'var(--color-primary, #0F766E)',
                      boxShadow: '0 14px 28px -8px rgba(15, 118, 110, 0.14)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 54,
                      height: 54,
                      borderRadius: 2.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 26,
                      bgcolor: t.bg,
                    }}
                  >
                    {t.icon}
                  </Box>
                  <Typography variant="h6" fontWeight={700} sx={{ fontSize: '1.1rem' }}>
                    {c.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'var(--color-text-secondary, #64748B)', flexGrow: 1, lineHeight: 1.6 }}
                  >
                    {c.text}
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      pt: 1,
                      color: 'var(--color-primary, #0F766E)',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                    }}
                  >
                    <span>Explore service</span>
                    <ArrowForwardRounded sx={{ fontSize: 16 }} />
                  </Box>
                </Paper>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* WHY US SECTION */}
      <Box component="section" sx={{ py: { xs: 8, md: 10 }, bgcolor: 'var(--color-background, #F8FAFC)' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', maxWidth: 560, mx: 'auto', mb: 6 }}>
            <Typography
              variant="overline"
              fontWeight={700}
              sx={{ letterSpacing: 1.8, color: 'var(--color-primary, #0F766E)' }}
            >
              WHY CHOOSE EVFINDER
            </Typography>
            <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5 }}>
              Built for Stress-Free EV Drives
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            {features.map((f) => (
              <Paper
                key={f.title}
                elevation={0}
                sx={{
                  flex: '1 1 280px',
                  p: 4,
                  borderRadius: 3.5,
                  border: '1px solid var(--color-border, #E2E8F0)',
                  bgcolor: 'var(--color-surface, #FFFFFF)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: 1.5,
                }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: 2.5,
                    bgcolor: 'var(--color-background, #F8FAFC)',
                    border: '1px solid var(--color-border, #E2E8F0)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {f.icon}
                </Box>
                <Typography variant="h6" fontWeight={700}>
                  {f.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'var(--color-text-secondary, #64748B)', lineHeight: 1.65 }}
                >
                  {f.text}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>

      {/* HOW IT WORKS SECTION */}
      <Box
        id="how"
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: 'var(--color-surface, #FFFFFF)',
          borderTop: '1px solid var(--color-border, #E2E8F0)',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', maxWidth: 560, mx: 'auto', mb: 6 }}>
            <Typography
              variant="overline"
              fontWeight={700}
              sx={{ letterSpacing: 1.8, color: 'var(--color-primary, #0F766E)' }}
            >
              SIMPLE PROCESS
            </Typography>
            <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5 }}>
              How It Works
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            {steps.map((s) => (
              <Box
                key={s.title}
                sx={{
                  flex: '1 1 260px',
                  p: 3.5,
                  borderRadius: 3.5,
                  bgcolor: 'var(--color-background, #F8FAFC)',
                  border: '1px solid var(--color-border, #E2E8F0)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    mb: 2,
                    borderRadius: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'var(--color-primary, #0F766E)',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '1.1rem',
                    boxShadow: '0 6px 14px rgba(15, 118, 110, 0.25)',
                  }}
                >
                  {s.step}
                </Box>
                <Typography variant="h6" fontWeight={700}>
                  {s.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mt: 1, color: 'var(--color-text-secondary, #64748B)', lineHeight: 1.6 }}
                >
                  {s.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* BOTTOM CTA BANNER */}
      <Box sx={{ py: 6, px: 2, bgcolor: 'var(--color-background, #F8FAFC)' }}>
        <Container maxWidth="lg">
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, md: 5 },
              borderRadius: 4,
              background: 'linear-gradient(135deg, #0F766E 0%, #115E59 100%)',
              color: '#FFFFFF',
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'flex-start', md: 'center' },
              justifyContent: 'space-between',
              gap: 3,
            }}
          >
            <Box>
              <Typography variant="h5" fontWeight={800}>
                Apna EV Charging Station ya Workshop register karein
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.5, color: '#CCFBF1' }}>
                Hazaron EV owners tak pahunchein aur apna business grow karein.
              </Typography>
            </Box>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              size="large"
              sx={{
                px: 3.5,
                py: 1.4,
                borderRadius: 2.5,
                textTransform: 'none',
                fontWeight: 700,
                bgcolor: 'var(--color-accent, #F59E0B)',
                color: '#0F172A',
                whiteSpace: 'nowrap',
                '&:hover': { bgcolor: '#D97706' },
              }}
            >
              Join as Provider
            </Button>
          </Paper>
        </Container>
      </Box>

      {/* FOOTER */}
      <Box
        component="footer"
        sx={{
          mt: 'auto',
          pt: 6,
          pb: 4,
          bgcolor: 'var(--color-text-primary, #0F172A)',
          color: '#CBD5E1',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, pb: 4 }}>
            <Box sx={{ flex: '2 1 280px' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1.5,
                    bgcolor: 'var(--color-primary, #0F766E)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <BoltRounded sx={{ color: 'var(--color-accent, #F59E0B)', fontSize: 20 }} />
                </Box>
                <Typography variant="h6" color="#FFFFFF" fontWeight={700}>
                  EVFinder
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#94A3B8', maxWidth: 340, lineHeight: 1.6 }}>
                EVFinder aap ko nazdeeki EV charging, repair, battery swap aur emergency towing services dhoondne mein madad karta hai.
              </Typography>
            </Box>

            <Box sx={{ flex: '1 1 160px', display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography variant="subtitle1" color="#FFFFFF" fontWeight={700}>
                Quick Links
              </Typography>
              <Typography
                component={RouterLink}
                to="/login"
                variant="body2"
                sx={{ color: '#94A3B8', textDecoration: 'none', '&:hover': { color: '#5EEAD4' } }}
              >
                Login
              </Typography>
              <Typography
                component={RouterLink}
                to="/register"
                variant="body2"
                sx={{ color: '#94A3B8', textDecoration: 'none', '&:hover': { color: '#5EEAD4' } }}
              >
                Sign up
              </Typography>
            </Box>

            <Box sx={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography variant="subtitle1" color="#FFFFFF" fontWeight={700}>
                Contact Support
              </Typography>
              <Typography variant="body2" sx={{ color: '#94A3B8' }}>
                support@evfinder.demo
              </Typography>
              <Typography variant="body2" sx={{ color: '#94A3B8' }}>
                0300-0000000
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

          <Typography variant="caption" display="block" align="center" sx={{ pt: 3, color: '#64748B' }}>
            © {new Date().getFullYear()} EVFinder. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}