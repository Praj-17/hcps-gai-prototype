/** Simulated thinking delay for scripted AI responses (~100–200ms default). */
export function mockLatency(minMs = 100, maxMs = 200) {
  const duration = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise((resolve) => setTimeout(resolve, duration));
}
