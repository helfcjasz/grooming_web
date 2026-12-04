export async function getVisits() {
  const response = await fetch('/api/items');

  if (!response.ok) {
    throw new Error('Не вдалося отримати список');
  }

  return response.json();
}


export async function createVisit(visit) {
  const response = await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(visit)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Не вдалося додати запис');
  }

  return data;
}


export async function deleteVisit(id) {
  const response = await fetch('/api/items/' + id, { method: 'DELETE' });

  if (!response.ok) {
    throw new Error('Не вдалося видалити запис');
  }
}
