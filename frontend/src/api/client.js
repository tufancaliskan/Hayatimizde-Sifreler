/**
 * API client for FastAPI backend.
 * Dev: Vite proxy (/api → localhost:8000), API_BASE boş kalır.
 * Vercel: vercel.json rewrite ile /api aynı origin üzerinden gider — VITE_API_URL gerekmez.
 * Doğrudan Render URL kullanılacaksa VITE_API_URL=https://xxx.onrender.com (sonda / yok).
 */

const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? 'API isteği başarısız');
  }

  return res.json();
}

/** Password strength and brute-force crack time */
export function analyzePassword(password) {
  return request('/api/password-strength', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

/** Caesar cipher encrypt/decrypt */
export function caesarCipher({ text, shift, mode }) {
  return request('/api/caesar', {
    method: 'POST',
    body: JSON.stringify({ text, shift, mode }),
  });
}

/** Phishing quiz scenarios */
export function getPhishingQuestions() {
  return request('/api/phishing-game');
}

/** Grade phishing quiz */
export function checkPhishingAnswers(answers) {
  return request('/api/phishing-game/check', {
    method: 'POST',
    body: JSON.stringify({ answers }),
  });
}

/** Health check */
export function checkHealth() {
  return request('/api/health');
}
