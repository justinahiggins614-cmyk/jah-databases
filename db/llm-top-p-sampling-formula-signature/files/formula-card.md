# Top-p Sampling Signature Formula Database

Keeps the smallest set of words whose probability adds up to p.

Formula: S_p = smallest set with sum_{i in S_p} p_i >= p;  zero the rest, renormalize

Symbols: Tokens are sorted by probability descending; the nucleus S_p is the smallest prefix whose cumulative probability reaches p (commonly 0.9 or 0.95); sampling happens inside the nucleus only.

Worked example: Probabilities [0.40, 0.25, 0.10, 0.08, 0.05, ...] with p = 0.9: cumulative sums 0.40, 0.65, 0.75, 0.83, 0.88, then the next token crosses 0.9, so about six tokens form the nucleus.

Variants: Also called nucleus sampling. Min-p sampling is a newer relative that thresholds relative to the top token's probability.

Pitfalls: p too close to 1 admits the long tail of bad tokens; p too low makes output repetitive.

Place in stack: Generation-time filter, usually after temperature.

Related: Top-k Sampling, Temperature Sampling, Softmax

By Anonymous of Peace. Free forever.
