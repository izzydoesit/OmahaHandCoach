const API_BASE = process.env.EXPO_PUBLIC_API_BASE;

export async function postHand(hand: { cards: string[]; userId: string }) {
  const response = await fetch(`${API_BASE}/api/hands`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(hand),
  });
  if (!response.ok) {
    throw new Error('Failed to post hand');
  }
  return response.json();
}

export async function fetchTrainingHistory(userId: string) {
  const res = await fetch(
    `${API_BASE}/handss?user_id=${encodeURIComponent(userId)}`,
  );
  if (!res.ok) {
    throw new Error('Failed to fetch training history');
  }
  return res.json();
}
