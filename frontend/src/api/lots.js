import { get } from './client';

export function fetchLots() {
  return get('/lots');
}

export function fetchLotMap() {
  return get('/lots/map');
}
