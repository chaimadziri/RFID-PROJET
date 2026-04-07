import { get } from './client';

export function fetchDevices() {
  return get('/devices');
}
