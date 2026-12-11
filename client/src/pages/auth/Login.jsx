import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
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
  EmailOutlined,
  LockOutlined,
  HandymanRounded,
  VerifiedUserOutlined,
  Google,
} from '@mui/icons-material';

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('customer'); // 'customer' | 'provider'
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleRoleChange = (_, newRole) => {
    if (newRole !== null) {
      setRole(newRole);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: yahan API call (axios.post('/api/login', { ...form, role })) lagayein.
    if (role === 'provider') {
      navigate('/provider/dashboard');
    } else {
      navigate('/services');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        bgcolor: 'var(--color-background, #F8FAFC)',
        fontFamily: 'var(--font-family, "Inter", sans-serif)',
      }}
    >
      {/* LEFT PANEL: Branding & Trust Section */}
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
        {/* Top Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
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
            <HandymanRounded sx={{ color: '#0F172A', fontSize: 25 }} />
          </Box>
          <Typography variant="h6" fontWeight={700} letterSpacing={0.5}>
            ServiceFinder
          </Typography>
        </Box>

        {/* Center Hero Copy */}
        <Box sx={{ maxWidth: 460 }}>
          <Typography variant="h3" fontWeight={800} sx={{ mb: 2, lineHeight: 1.2 }}>
            Trusted professionals, right at your doorstep.
          </Typography>
          <Typography variant="body1" sx={{ color: '#CCFBF1', mb: 4, lineHeight: 1.7 }}>
            Connect with verified electricians, plumbers, cleaners, and home experts in minutes. Fast booking, transparent pricing.
          </Typography>

          {/* Feature Pill */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.5,
              px: 2.5,
              py: 1.5,
              borderRadius: 3,
              bgcolor: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <VerifiedUserOutlined sx={{ color: 'var(--color-accent, #F59E0B)' }} />
            <Typography variant="body2" fontWeight={500}>
              100% Background-Verified Service Providers
            </Typography>
          </Box>
        </Box>

        {/* Footer Text */}
        <Typography variant="caption" sx={{ color: '#99F6E4' }}>
          © {new Date().getFullYear()} ServiceFinder Inc. All rights reserved.
        </Typography>
      </Box>

      {/* RIGHT PANEL: Login Form */}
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
            maxWidth: 440,
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            border: '1px solid var(--color-border, #E2E8F0)',
            bgcolor: 'var(--color-surface, #FFFFFF)',
            boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.05)',
          }}
        >
          {/* Mobile Brand Header */}
          <Box
            sx={{
              display: { xs: 'flex', md: 'none' },
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              mb: 3,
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
              <HandymanRounded sx={{ color: '#FFFFFF', fontSize: 20 }} />
            </Box>
            <Typography
              variant="h6"
              fontWeight={700}
              sx={{ color: 'var(--color-primary, #0F766E)' }}
            >
              ServiceFinder
            </Typography>
          </Box>

          <Typography
            variant="h5"
            fontWeight={700}
            sx={{ color: 'var(--color-text-primary, #0F172A)', mb: 0.5 }}
          >
            Welcome back
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'var(--color-text-secondary, #64748B)', mb: 3 }}
          >
            Sign in to manage your bookings and services
          </Typography>

          {/* Role Switcher (Customer vs Service Provider) */}
          <ToggleButtonGroup
            value={role}
            exclusive
            onChange={handleRoleChange}
            fullWidth
            size="small"
            sx={{
              mb: 3,
              bgcolor: 'var(--color-background, #F8FAFC)',
              border: '1px solid var(--color-border, #E2E8F0)',
              p: 0.5,
              borderRadius: 2.5,
              '& .MuiToggleButton-root': {
                border: 'none',
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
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
            <ToggleButton value="customer">I need a Service</ToggleButton>
            <ToggleButton value="provider">I&apos;m a Provider</ToggleButton>
          </ToggleButtonGroup>

          {/* Form */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2.2 }}
          >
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

            <TextField
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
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

            {/* Remember Me & Forgot Password Row */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mt: -0.5,
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    name="rememberMe"
                    checked={form.rememberMe}
                    onChange={handleChange}
                    size="small"
                    sx={{
                      color: 'var(--color-border, #E2E8F0)',
                      '&.Mui-checked': { color: 'var(--color-primary, #0F766E)' },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: 'var(--color-text-secondary, #64748B)' }}>
                    Remember me
                  </Typography>
                }
              />
              <Link
                component={RouterLink}
                to="/forgot-password"
                variant="body2"
                fontWeight={600}
                underline="hover"
                sx={{ color: 'var(--color-primary, #0F766E)' }}
              >
                Forgot password?
              </Link>
            </Box>

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{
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
              Sign In as {role === 'customer' ? 'Customer' : 'Provider'}
            </Button>
          </Box>

          <Divider sx={{ my: 3, borderColor: 'var(--color-border, #E2E8F0)' }}>
            <Typography variant="caption" sx={{ color: 'var(--color-text-secondary, #64748B)' }}>
              OR CONTINUE WITH
            </Typography>
          </Divider>

          {/* Social Login */}
          <Button
            variant="outlined"
            fullWidth
            startIcon={<Google sx={{ color: '#EA4335' }} />}
            sx={{
              py: 1.2,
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
            Sign in with Google
          </Button>

          {/* Register Redirect */}
          <Typography
            variant="body2"
            align="center"
            sx={{ color: 'var(--color-text-secondary, #64748B)', mt: 3 }}
          >
            Don&apos;t have an account?{' '}
            <Link
              component={RouterLink}
              to="/register"
              fontWeight={700}
              underline="hover"
              sx={{ color: 'var(--color-primary, #0F766E)' }}
            >
              Create account
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}