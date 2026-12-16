# Softmax Signature Formula Database

Turns raw scores into probabilities that add up to 1.

Formula: p_i = exp(z_i) / sum_{j=1..K} exp(z_j)

Symbols: z_i are raw scores (logits); exp makes them positive; dividing by the sum makes all p_i add to exactly 1.

Worked example: Logits [2, 1, 0] become exp values [7.39, 2.72, 1.0], sum 11.11, probabilities about [0.67, 0.24, 0.09].

Variants: Numerically stable softmax subtracts the max logit first; sparsemax and entmax give exact zeros; log-softmax is used inside loss computation.

Pitfalls: Softmax is sensitive to scale: multiplying logits by 10 sharpens the distribution toward one-hot.

Place in stack: Used in attention weights and in the final next-token distribution.

Related: Scaled Dot-Product Attention, Next-Token Prediction, Temperature Sampling

By Anonymous of Peace. Free forever.
