import { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Box, Button, Drawer, IconButton, Typography } from '@mui/material';
// import Logo from '../../components/Logo';

const NAV = [
  { label: '📊 Dashboard', to: '/provider/dashboard' },
  { label: '➕ Add Service', to: '/provider/add-service' },
];

function SidebarContent({ onNavigate }) {
  const { pathname } = useLocation();

  return (
    <Box
      sx={{
        width: 240,
        height: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 0.5,
        p: 2,
        bgcolor: '#0f172a',
        color: '#fff',
      }}
    >
      {/* <Logo to="/provider/dashboard" color="#fff" sx={{ mb: 3, px: 1 }} /> */}

      {NAV.map((item) => {
        const active = pathname === item.to;
        return (
          <Button
            key={item.to}
            component={RouterLink}
            to={item.to}
            onClick={onNavigate}
            variant={active ? 'contained' : 'text'}
            sx={{
              justifyContent: 'flex-start',
              color: '#fff',
              px: 2,
              py: 1,
              '&:hover': { bgcolor: active ? 'primary.dark' : 'rgba(255,255,255,0.08)' },
            }}
          >
            {item.label}
          </Button>
        );
      })}

      <Box sx={{ flexGrow: 1 }} />

      <Button
        component={RouterLink}
        to="/login"
        sx={{ justifyContent: 'flex-start', color: '#fca5a5', px: 2, py: 1 }}
      >
        ↩ Logout
      </Button>
    </Box>
  );
}

export default function DashboardLayout({ title, action, children }) {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Desktop sidebar */}
      <Box
        component="aside"
        sx={{
          display: { xs: 'none', md: 'block' },
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          height: '100vh',
        }}
      >
        <SidebarContent />
      </Box>

      {/* Mobile sidebar (burger se khulta hai) */}
      <Drawer open={open} onClose={() => setOpen(false)} sx={{ display: { md: 'none' } }}>
        <SidebarContent onNavigate={() => setOpen(false)} />
      </Drawer>

      <Box component="main" sx={{ flex: 1, minWidth: 0, p: { xs: 2, md: 4 } }}>
        <Box
          component="header"
          sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, flexWrap: 'wrap' }}
        >
          <IconButton
            aria-label="Menu"
            onClick={() => setOpen(true)}
            sx={{ display: { md: 'none' }, fontSize: 24 }}
          >
            ☰
          </IconButton>
          <Typography variant="h5" fontWeight={700} sx={{ flexGrow: 1 }}>
            {title}
          </Typography>
          {action}
        </Box>

        {children}
      </Box>
    </Box>
  );
}
