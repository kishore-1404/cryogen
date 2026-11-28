export interface AttentionInput {
  tokens: string[];
  queries: number[][];
  keys: number[][];
  values: number[][];
  causalMask: boolean;
  temperature?: number;
}

export interface AttentionResult {
  tokens: string[];
  dk: number;
  rawScores: number[][];
  scaledScores: number[][];
  weights: number[][];
  outputs: number[][];
}

export const DEFAULT_ATTENTION_INPUT: AttentionInput = {
  tokens: ["The", "lock", "expired", "early"],
  queries: [
    [1.0, 0.2, 0.1, 0.4],
    [0.3, 1.2, 0.8, 0.1],
    [0.2, 1.1, 1.3, 0.3],
    [0.4, 0.5, 1.0, 1.1],
  ],
  keys: [
    [1.0, 0.1, 0.2, 0.3],
    [0.2, 1.3, 0.7, 0.2],
    [0.1, 0.9, 1.4, 0.4],
    [0.3, 0.4, 0.8, 1.2],
  ],
  values: [
    [0.8, 0.1, 0.2],
    [0.2, 0.9, 0.3],
    [0.1, 0.7, 0.8],
    [0.3, 0.2, 0.9],
  ],
  causalMask: true,
  temperature: 1.0,
};

function dotProduct(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error(`Vector dimension mismatch: ${a.length} !== ${b.length}`);
  }
  let sum = 0;
  for (let i = 0; i < a.length; i += 1) {
    sum += (a[i] ?? 0) * (b[i] ?? 0);
  }
  return sum;
}

function softmaxRow(logits: number[], maskLimit?: number): number[] {
  const validIndices = logits.map((_, idx) => maskLimit === undefined || idx <= maskLimit);
  const maxLogit = Math.max(...logits.filter((_, idx) => validIndices[idx]));
  const exps = logits.map((val, idx) => (validIndices[idx] ? Math.exp(val - maxLogit) : 0));
  const sumExp = exps.reduce((acc, v) => acc + v, 0);
  return exps.map((v) => (sumExp > 0 ? v / sumExp : 0));
}

/**
 * Pure scaled dot-product self-attention calculation:
 * Attention(Q, K, V) = softmax((Q K^T) / (sqrt(d_k) * temperature) + M) V
 */
export function computeScaledDotProductAttention(input: AttentionInput): AttentionResult {
  const { tokens, queries, keys, values, causalMask, temperature = 1.0 } = input;
  const seqLen = tokens.length;
  if (queries.length !== seqLen || keys.length !== seqLen || values.length !== seqLen) {
    throw new Error("Token count must match Q, K, V sequence length.");
  }
  if (temperature <= 0) {
    throw new Error("Temperature must be > 0.");
  }
  const dk = queries[0]?.length ?? 0;
  if (dk === 0) {
    throw new Error("Key/Query dimension d_k must be > 0.");
  }

  const scale = Math.sqrt(dk) * temperature;
  const rawScores: number[][] = [];
  const scaledScores: number[][] = [];
  const weights: number[][] = [];

  for (let i = 0; i < seqLen; i += 1) {
    const rawRow: number[] = [];
    const scaledRow: number[] = [];
    const qRow = queries[i] ?? [];
    for (let j = 0; j < seqLen; j += 1) {
      const kRow = keys[j] ?? [];
      const dot = dotProduct(qRow, kRow);
      rawRow.push(dot);
      scaledRow.push(dot / scale);
    }
    rawScores.push(rawRow);
    scaledScores.push(scaledRow);
    weights.push(softmaxRow(scaledRow, causalMask ? i : undefined));
  }

  const dv = values[0]?.length ?? 0;
  const outputs: number[][] = Array.from({ length: seqLen }, (_, i) => {
    const wRow = weights[i] ?? [];
    return Array.from({ length: dv }, (__, d) =>
      wRow.reduce((acc, w, j) => acc + w * (values[j]?.[d] ?? 0), 0),
    );
  });

  return {
    tokens,
    dk,
    rawScores,
    scaledScores,
    weights,
    outputs,
  };
}
