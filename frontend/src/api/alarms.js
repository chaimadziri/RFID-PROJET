import { get } from './client';

export function fetchAlarms() {
  return get('/alarms');
}
