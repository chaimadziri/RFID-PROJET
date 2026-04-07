import { get } from './client';

export function fetchSensors() {
  return get('/sensors');
}
