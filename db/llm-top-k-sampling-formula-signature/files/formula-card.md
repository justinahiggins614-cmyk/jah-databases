# Top-k Sampling Signature Formula Database

Keeps only the k likeliest words, then samples from them.

Formula: S_k = topk(p);  p_i = 0 for all i not in S_k, then renormalize

Symbols: p is the next-token distribution; S_k is the set of k highest-probability tokens; all other tokens are zeroed and the survivors are renormalized to sum to 1 before sampling.

Worked example: With k = 3 and probabilities [0.40, 0.25, 0.10, 0.08, ...], only the first three survive, renormalized to about [0.53, 0.33, 0.13].

Variants: k ranges from 1 (greedy) to 50 or more; top-k is often combined with temperature and top-p, applied in sequence.

Pitfalls: Fixed k is blunt: when the model is sure, k includes junk; when unsure, k may cut good options. Top-p adapts to confidence instead.

Place in stack: Generation-time filter on the sampling distribution.

Related: Temperature Sampling, Top-p Sampling, Softmax

By Anonymous of Peace. Free forever.
