# Feed-Forward Network Signature Formula Database

Two linear layers with a GELU in between process every token.

Formula: FFN(x) = sigma(x W_1 + b_1) W_2 + b_2

Symbols: x is one token vector; W_1 expands to a wider hidden size (often 4x); sigma is the activation (GELU, or SwiGLU in many modern models); W_2 projects back to model width.

Worked example: A 512-wide token expands to 2048 hidden units, GELU gates them, and W_2 returns a 512-wide update. Most model parameters live in these matrices.

Variants: SwiGLU gated variants use three matrices; mixture-of-experts replaces one FFN with many expert FFNs and a router.

Pitfalls: The FFN acts per token with no mixing between positions; all cross-token mixing happens in attention.

Place in stack: Second sublayer of every transformer block, after attention.

Related: Residual Connection, Layer Normalization

By Anonymous of Peace. Free forever.
