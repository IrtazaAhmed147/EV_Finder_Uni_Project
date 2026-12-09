import { Chip } from '@mui/material';
import { SERVICE_TYPES } from '../data/services';

export default function TypeBadge({ type }) {
  const t = SERVICE_TYPES[type];
  if (!t) return null;
  return (
    <Chip
      size="small"
      label={`${t.icon} ${t.label}`}
      sx={{ bgcolor: t.bg, color: t.color, fontWeight: 600 }}
    />
  );
}
