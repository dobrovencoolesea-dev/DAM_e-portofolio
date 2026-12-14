// API-ul DummyJSON (neschimbat față de proiectul de pornire).

const BASE_URL = 'https://dummyjson.com';

export async function login(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Autentificare eșuată');
  return data; // conține accessToken, id, username, firstName, lastName, email, image
}

export async function getMe(token) {
  const res = await fetch(`${BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Sesiune invalidă');
  return data;
}