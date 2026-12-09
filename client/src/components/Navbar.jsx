import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  IconButton,
  Drawer,
  Divider,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  MenuRounded,
  CloseRounded,
  BoltRounded,
} from '@mui/icons-material';
// import Logo from './Logo';

export default function Navbar({ logoTo = '/', items = [] }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(false);

  const renderItem = (item, onClick, fullWidth = false) => {
    if (item.text) {
      return (
        <Typography
          key={item.label}
          variant="body2"
          sx={{
            color: 'var(--color-text-secondary, #64748B)',
            fontWeight: 600,
            px: fullWidth ? 1 : 1.5,
            py: fullWidth ? 1 : 0.5,
            bgcolor: 'var(--color-background, #F8FAFC)',
            borderRadius: 2,
            border: '1px solid var(--color-border, #E2E8F0)',
            textAlign: fullWidth ? 'center' : 'left',
          }}
        >
          {item.label}
        </Typography>
      );
    }

    const variant = item.variant || 'text';
    const linkProps = item.to
      ? { component: RouterLink, to: item.to }
      : { href: item.href };

    // Global theme styling based on button variant
    const getVariantStyles = () => {
      if (variant === 'contained') {
        return {
          bgcolor: 'var(--color-primary, #0F766E)',
          color: '#FFFFFF',
          boxShadow: '0 4px 10px rgba(15, 118, 110, 0.22)',
          '&:hover': {
            bgcolor: 'var(--color-primary-hover, #115E59)',
            boxShadow: '0 6px 14px rgba(17, 94, 89, 0.3)',
          },
        };
      }
      if (variant === 'outlined') {
        return {
          color: 'var(--color-primary, #0F766E)',
          borderColor: 'var(--color-primary, #0F766E)',
          '&:hover': {
            borderColor: 'var(--color-primary-hover, #115E59)',
            bgcolor: 'rgba(15, 118, 110, 0.06)',
          },
        };
      }
      return {
        color: 'var(--color-text-primary, #0F172A)',
        '&:hover': {
          color: 'var(--color-primary, #0F766E)',
          bgcolor: 'rgba(15, 118, 110, 0.06)',
        },
      };
    };

    return (
      <Button
        key={item.label}
        variant={variant}
        size={item.size || 'medium'}
        fullWidth={fullWidth}
        onClick={onClick}
        {...linkProps}
        sx={{
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.925rem',
          borderRadius: 2.2,
          px: variant === 'text' ? 1.8 : 2.5,
          py: variant === 'text' ? 0.8 : 0.9,
          transition: 'all 0.2s ease',
          ...getVariantStyles(),
        }}
      >
        {item.label}
      </Button>
    );
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--color-border, #E2E8F0)',
        color: 'var(--color-text-primary, #0F172A)',
      }}
    >
      <Container maxWidth="lg" >
        <Toolbar
          disableGutters
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 68,
          }}
        >
          {/* Brand Logo (Replace with <Logo to={logoTo} /> if needed) */}
          <Box
            component={RouterLink}
            to={logoTo}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.2,
              textDecoration: 'none',
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                bgcolor: 'var(--color-primary, #0F766E)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(15, 118, 110, 0.25)',
              }}
            >
              <BoltRounded sx={{ color: 'var(--color-accent, #F59E0B)', fontSize: 24 }} />
            </Box>
            <Typography
              variant="h6"
              fontWeight={800}
              sx={{
                color: 'var(--color-text-primary, #0F172A)',
                letterSpacing: '-0.02em',
              }}
            >
              EV
              <Box component="span" sx={{ color: 'var(--color-primary, #0F766E)' }}>
                Finder
              </Box>
            </Typography>
          </Box>

          {/* Navigation Links / Mobile Drawer */}
          {isMobile ? (
            <>
              <IconButton
                aria-label="Open navigation menu"
                onClick={() => setOpen(true)}
                sx={{
                  color: 'var(--color-text-primary, #0F172A)',
                  bgcolor: 'var(--color-background, #F8FAFC)',
                  border: '1px solid var(--color-border, #E2E8F0)',
                  borderRadius: 2,
                }}
              >
                <MenuRounded />
              </IconButton>

              <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                PaperProps={{
                  sx: {
                    width: 280,
                    bgcolor: 'var(--color-surface, #FFFFFF)',
                    p: 2.5,
                    display: 'flex',
                    flexDirection: 'column',
                  },
                }}
              >
                {/* Drawer Header */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mb: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 30,
                        height: 30,
                        borderRadius: 1.5,
                        bgcolor: 'var(--color-primary, #0F766E)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <BoltRounded sx={{ color: 'var(--color-accent, #F59E0B)', fontSize: 18 }} />
                    </Box>
                    <Typography variant="subtitle1" fontWeight={800}>
                      EVFinder
                    </Typography>
                  </Box>

                  <IconButton
                    size="small"
                    onClick={() => setOpen(false)}
                    sx={{ color: 'var(--color-text-secondary, #64748B)' }}
                  >
                    <CloseRounded fontSize="small" />
                  </IconButton>
                </Box>

                <Divider sx={{ borderColor: 'var(--color-border, #E2E8F0)', mb: 2.5 }} />

                {/* Drawer Links (Flexbox) */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {items.map((item) => renderItem(item, () => setOpen(false), true))}
                </Box>
              </Drawer>
            </>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              {items.map((item) => renderItem(item))}
            </Box>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}