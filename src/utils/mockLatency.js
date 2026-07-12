/** Simulated thinking delay for scripted AI responses (1–3s per spec). */
export function mockLatency(minMs = 1000, maxMs = 3000) {
  const duration = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise((resolve) => setTimeout(resolve, duration));
}
