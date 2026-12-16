# Multi-Head Attention Signature Formula Database

Several attention heads look for different patterns, then merge them.

Formula: MultiHead(Q,K,V) = Concat(head_1, ..., head_h) W^O,  head_i = Attn(Q W_i^Q, K W_i^K, V W_i^V)

Symbols: h is the number of heads; each head attends in a smaller subspace; outputs are concatenated and projected by W^O back to model width.

Worked example: With d = 512 and h = 8, each head works in 64 dimensions. One head may track syntax, another long-range references; W^O blends them.

Variants: Grouped-query and multi-query attention cut K/V heads for speed; head counts and widths vary by model size.

Pitfalls: Heads are not hand-assigned jobs; their specializations emerge from training and can overlap or be redundant.

Place in stack: Every transformer block contains one multi-head attention sublayer.

Related: Query Key Value, Scaled Dot-Product Attention, KV Cache

By Anonymous of Peace. Free forever.
