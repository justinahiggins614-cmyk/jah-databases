# Residual Connection Signature Formula Database

Adds the input back to the output so gradients keep flowing.

Formula: y = x + Sublayer(x)

Symbols: x is the sublayer input; Sublayer is attention or FFN; the output adds the untouched x, so the block learns a correction instead of a full replacement.

Worked example: If attention output is small, y is close to x and information passes through unchanged. Deep stacks stay trainable because gradients have a direct path backward.

Variants: Pre-norm places normalization inside the residual branch; post-norm normalizes after the addition. Pre-norm trains more stably at depth.

Pitfalls: Removing residuals makes very deep transformers nearly untrainable due to vanishing gradients.

Place in stack: Wraps both attention and FFN sublayers in every block.

Related: Layer Normalization, Feed-Forward Network, Gradient Descent

By Anonymous of Peace. Free forever.
