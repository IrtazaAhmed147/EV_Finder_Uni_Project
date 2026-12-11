import { Link as RouterLink } from 'react-router-dom';
import { Paper, Box, Typography, Chip, Button, Divider } from '@mui/material';
import {
  NearMeOutlined,
  LocationOnOutlined,
  ArrowForwardRounded,
} from '@mui/icons-material';
import TypeBadge from './TypeBadge';

export default function ServiceCard({ service }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3.5,
        border: '1px solid var(--color-border, #E2E8F0)',
        bgcolor: 'var(--color-surface, #FFFFFF)',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: 'var(--color-primary, #0F766E)',
          boxShadow: '0 10px 24px -8px rgba(15, 118, 110, 0.14)',
          transform: 'translateY(-2px)',
        },
      }}
    >
      {/* Top Row: Service Type Badge + Distance Pill */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 1,
          flexWrap: 'wrap',
        }}
      >
        <TypeBadge type={service.type} />

        <Chip
          icon={<NearMeOutlined sx={{ fontSize: '15px !important', color: 'var(--color-primary, #0F766E) !important' }} />}
          size="small"
          label={`${service.distance} km`}
          sx={{
            fontWeight: 700,
            fontSize: '0.75rem',
            borderRadius: 2,
            bgcolor: 'rgba(15, 118, 110, 0.08)',
            color: 'var(--color-primary, #0F766E)',
            border: '1px solid rgba(15, 118, 110, 0.18)',
          }}
        />
      </Box>

      {/* Title & Address */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.6 }}>
        <Typography
          variant="h6"
          fontWeight={700}
          sx={{
            color: 'var(--color-text-primary, #0F172A)',
            fontSize: '1.08rem',
            lineHeight: 1.3,
          }}
        >
          {service.title}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.6 }}>
          <LocationOnOutlined
            sx={{
              fontSize: 17,
              color: 'var(--color-text-secondary, #64748B)',
              mt: '2px',
              flexShrink: 0,
            }}
          />
          <Typography
            variant="body2"
            sx={{
              color: 'var(--color-text-secondary, #64748B)',
              lineHeight: 1.5,
            }}
          >
            {service.address}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ borderColor: 'var(--color-border, #E2E8F0)', my: 0.2 }} />

      {/* Bottom Row: Price + Details CTA */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.6, flexWrap: 'wrap' }}>
          <Typography
            variant="subtitle1"
            fontWeight={800}
            sx={{ color: 'var(--color-primary, #0F766E)', fontSize: '1.05rem' }}
          >
            Rs {service.price.toLocaleString()}
          </Typography>
          {service.unit && (
            <Typography
              variant="caption"
              fontWeight={600}
              sx={{ color: 'var(--color-text-secondary, #64748B)' }}
            >
              {service.unit}
            </Typography>
          )}
        </Box>

        <Button
          component={RouterLink}
          to={`/services/${service.id}`}
          variant="outlined"
          size="small"
          endIcon={<ArrowForwardRounded sx={{ fontSize: '16px !important' }} />}
          sx={{
            borderRadius: 2,
            px: 1.8,
            py: 0.65,
            textTransform: 'none',
            fontWeight: 700,
            color: 'var(--color-primary, #0F766E)',
            borderColor: 'rgba(15, 118, 110, 0.35)',
            bgcolor: 'rgba(15, 118, 110, 0.04)',
            '&:hover': {
              bgcolor: 'var(--color-primary, #0F766E)',
              borderColor: 'var(--color-primary, #0F766E)',
              color: '#FFFFFF',
            },
          }}
        >
          Details
        </Button>
      </Box>
    </Paper>
  );
}