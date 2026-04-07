export async function fetchHistory() {
  const res = await fetch('http://localhost:3002/api/history');
  console.log('STATUS:', res.status);

  const data = await res.json();
  console.log('DATA:', data);

  return data;
}