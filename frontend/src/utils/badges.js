export const deviceStatusClass = {
  online: 'badge-green',
  offline: 'badge-gray',
  error: 'badge-red',
};

export const alarmSeverityClass = {
  low: 'badge-blue',
  medium: 'badge-orange',
  high: 'badge-red',
  critical: 'badge-critical',
};

export const lotStatusClass = {
  'in-transit': 'badge-blue',
  arrived: 'badge-green',
  pending: 'badge-orange',
  error: 'badge-red',
};

export function badge(map, value) {
  return map[value] || 'badge-gray';
}
