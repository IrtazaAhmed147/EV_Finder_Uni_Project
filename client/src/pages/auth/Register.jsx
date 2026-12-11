import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Divider,
  IconButton,
  InputAdornment,
  Link,
  Paper,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  PersonOutlineRounded,
  EmailOutlined,
  PhoneOutlined,
  LockOutlined,
  BoltRounded,
  LocationOnOutlined,
  BuildCircleOutlined,
  DirectionsCarFilledOutlined,
  HandymanOutlined,
  Google,
} from '@mui/icons-material';

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState('customer'); // 'customer' | 'provider'
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRoleChange = (_, newRole) => {
    if (newRole !== null) {
      setRole(newRole);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: yahan API call (axios.post('/api/register', { ...form, role })) lagayein.
    navigate('/login');
  };

  const inputStyles = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2.5,
      '& fieldset': { borderColor: 'var(--color-border, #E2E8F0)' },
      '&:hover fieldset': { borderColor: 'var(--color-primary, #0F766E)' },
      '&.Mui-focused fieldset': { borderColor: 'var(--color-primary, #0F766E)' },
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: 'var(--color-primary, #0F766E)',
    },
  };

  const highlights = [
    {
      icon: <LocationOnOutlined sx={{ color: 'var(--color-accent, #F59E0B)' }} />,
      text: '10 km ke andar nazdeeki EV services',
    },
    {
      icon: <BoltRounded sx={{ color: 'var(--color-accent, #F59E0B)' }} />,
      text: 'Ek click mein instant quick booking',
    },
    {
      icon: <BuildCircleOutlined sx={{ color: 'var(--color-accent, #F59E0B)' }} />,
      text: 'Providers ke liye apni service list aur grow karein',
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        bgcolor: 'var(--color-background, #F8FAFC)',
        fontFamily: 'var(--font-family, "Inter", sans-serif)',
      }}
    >
      {/* LEFT PANEL: Branding & Highlights (AuthLayout Replacement) */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 6,
          background: 'linear-gradient(145deg, #0F766E 0%, #115E59 60%, #0F172A 100%)',
          color: '#FFFFFF',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top Brand Logo */}
        <Box
          component={RouterLink}
          to="/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            textDecoration: 'none',
            color: '#FFFFFF',
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2.5,
              bgcolor: 'var(--color-accent, #F59E0B)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(245, 158, 11, 0.35)',
            }}
          >
            <BoltRounded sx={{ color: '#0F172A', fontSize: 26 }} />
          </Box>
          <Typography variant="h6" fontWeight={800} letterSpacing={0.3}>
            EVFinder
          </Typography>
        </Box>

        {/* Center Hero Copy & Feature Pills */}
        <Box sx={{ maxWidth: 460 }}>
          <Typography variant="h3" fontWeight={800} sx={{ mb: 2, lineHeight: 1.2 }}>
            Join the smartest EV service network.
          </Typography>
          <Typography variant="body1" sx={{ color: '#CCFBF1', mb: 4, lineHeight: 1.7 }}>
            Chahe aapko fast charging chahiye ho ya apni workshop list karni ho — aaj hi EVFinder ka hissa banein.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {highlights.map((item) => (
              <Box
                key={item.text}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 2.5,
                  py: 1.5,
                  borderRadius: 3,
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                }}
              >
                {item.icon}
                <Typography variant="body2" fontWeight={500}>
                  {item.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Footer Text */}
        <Typography variant="caption" sx={{ color: '#99F6E4' }}>
          © {new Date().getFullYear()} EVFinder. All rights reserved.
        </Typography>
      </Box>

      {/* RIGHT PANEL: Register Form */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2.5, sm: 4 },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: '100%',
            maxWidth: 460,
            p: { xs: 3, sm: 4.5 },
            borderRadius: 4,
            border: '1px solid var(--color-border, #E2E8F0)',
            bgcolor: 'var(--color-surface, #FFFFFF)',
            boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.05)',
          }}
        >
          {/* Mobile Brand Header */}
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: { xs: 'flex', md: 'none' },
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              mb: 3,
              textDecoration: 'none',
            }}
          >
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: 1.5,
                bgcolor: 'var(--color-primary, #0F766E)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <BoltRounded sx={{ color: 'var(--color-accent, #F59E0B)', fontSize: 20 }} />
            </Box>
            <Typography
              variant="h6"
              fontWeight={800}
              sx={{ color: 'var(--color-text-primary, #0F172A)' }}
            >
              EV<Box component="span" sx={{ color: 'var(--color-primary, #0F766E)' }}>Finder</Box>
            </Typography>
          </Box>

          <Typography
            variant="h5"
            fontWeight={800}
            sx={{ color: 'var(--color-text-primary, #0F172A)', mb: 0.5 }}
          >
            Create account
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'var(--color-text-secondary, #64748B)', mb: 3 }}
          >
            Select your role and get started in seconds
          </Typography>

          {/* Role Switcher */}
          <Box sx={{ mb: 2.5 }}>
            <Typography
              variant="caption"
              fontWeight={700}
              sx={{
                display: 'block',
                mb: 1,
                color: 'var(--color-text-secondary, #64748B)',
                textTransform: 'uppercase',
                letterSpacing: 0.6,
              }}
            >
              I am registering as a:
            </Typography>
            <ToggleButtonGroup
              value={role}
              exclusive
              onChange={handleRoleChange}
              fullWidth
              size="small"
              sx={{
                bgcolor: 'var(--color-background, #F8FAFC)',
                border: '1px solid var(--color-border, #E2E8F0)',
                p: 0.5,
                borderRadius: 2.5,
                '& .MuiToggleButton-root': {
                  border: 'none',
                  borderRadius: 2,
                  py: 1,
                  textTransform: 'none',
                  fontWeight: 600,
                  gap: 1,
                  color: 'var(--color-text-secondary, #64748B)',
                  '&.Mui-selected': {
                    bgcolor: 'var(--color-surface, #FFFFFF)',
                    color: 'var(--color-primary, #0F766E)',
                    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.08)',
                    '&:hover': { bgcolor: 'var(--color-surface, #FFFFFF)' },
                  },
                },
              }}
            >
              <ToggleButton value="customer">
                <DirectionsCarFilledOutlined fontSize="small" />
                Customer
              </ToggleButton>
              <ToggleButton value="provider">
                <HandymanOutlined fontSize="small" />
                Provider
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {/* Registration Form */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            <TextField
              label="Full Name"
              name="name"
              placeholder="Ali Khan"
              value={form.name}
              onChange={handleChange}
              required
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutlineRounded fontSize="small" sx={{ color: 'var(--color-text-secondary, #64748B)' }} />
                  </InputAdornment>
                ),
              }}
              sx={inputStyles}
            />

            <TextField
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlined fontSize="small" sx={{ color: 'var(--color-text-secondary, #64748B)' }} />
                  </InputAdornment>
                ),
              }}
              sx={inputStyles}
            />

            <TextField
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="0300-1234567"
              value={form.phone}
              onChange={handleChange}
              required
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneOutlined fontSize="small" sx={{ color: 'var(--color-text-secondary, #64748B)' }} />
                  </InputAdornment>
                ),
              }}
              sx={inputStyles}
            />

            <TextField
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              value={form.password}
              onChange={handleChange}
              required
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined fontSize="small" sx={{ color: 'var(--color-text-secondary, #64748B)' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={inputStyles}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{
                mt: 0.5,
                py: 1.4,
                borderRadius: 2.5,
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                bgcolor: 'var(--color-primary, #0F766E)',
                boxShadow: '0 4px 12px rgba(15, 118, 110, 0.25)',
                '&:hover': {
                  bgcolor: 'var(--color-primary-hover, #115E59)',
                  boxShadow: '0 6px 16px rgba(17, 94, 89, 0.35)',
                },
              }}
            >
              Create {role === 'customer' ? 'Customer' : 'Provider'} Account
            </Button>
          </Box>

          <Divider sx={{ my: 2.5, borderColor: 'var(--color-border, #E2E8F0)' }}>
            <Typography variant="caption" sx={{ color: 'var(--color-text-secondary, #64748B)' }}>
              OR SIGN UP WITH
            </Typography>
          </Divider>

          {/* Google Sign Up */}
          <Button
            variant="outlined"
            fullWidth
            startIcon={<Google sx={{ color: '#EA4335' }} />}
            sx={{
              py: 1.15,
              borderRadius: 2.5,
              textTransform: 'none',
              fontWeight: 600,
              color: 'var(--color-text-primary, #0F172A)',
              borderColor: 'var(--color-border, #E2E8F0)',
              '&:hover': {
                borderColor: 'var(--color-primary, #0F766E)',
                bgcolor: 'var(--color-background, #F8FAFC)',
              },
            }}
          >
            Continue with Google
          </Button>

          {/* Login Redirect */}
          <Typography
            variant="body2"
            align="center"
            sx={{ color: 'var(--color-text-secondary, #64748B)', mt: 3 }}
          >
            Already have an account?{' '}
            <Link
              component={RouterLink}
              to="/login"
              fontWeight={700}
              underline="hover"
              sx={{ color: 'var(--color-primary, #0F766E)' }}
            >
              Login
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}