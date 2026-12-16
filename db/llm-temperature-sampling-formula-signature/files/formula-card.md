# Temperature Sampling Signature Formula Database

Low T is safe and focused. High T is creative and random.

Formula: p_i = exp(z_i / T) / sum_j exp(z_j / T)

Symbols: z_i are logits; T is temperature. T below 1 sharpens the distribution toward the top token; T above 1 flattens it toward uniform; T approaching 0 becomes greedy decoding.

Worked example: Logits [2, 1, 0] at T=1 give about [0.67, 0.24, 0.09]. At T=0.5 they sharpen to about [0.87, 0.12, 0.02]. At T=2 they flatten to about [0.51, 0.31, 0.19].

Variants: Temperature is combined with top-k and top-p filters; typical settings run 0.7 to 1.0 for creative text and near 0 for factual or code tasks.

Pitfalls: High temperature raises the chance of incoherent or false continuations; it does not add knowledge.

Place in stack: Applied to logits at generation time, before sampling.

Related: Softmax, Top-k Sampling, Top-p Sampling

By Anonymous of Peace. Free forever.
