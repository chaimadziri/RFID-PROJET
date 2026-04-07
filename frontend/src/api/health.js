export async function fetchHealth() {
  const base = import.meta.env.VITE_API_BASE || '/api';
  const res = await fetch(`${base}/health`);
  if (!res.ok) throw new Error('unhealthy');
  return res.json();
}
