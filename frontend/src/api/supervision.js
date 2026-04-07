import { get } from './client';

export function fetchOverview() {
  return get('/supervision/overview');
}
