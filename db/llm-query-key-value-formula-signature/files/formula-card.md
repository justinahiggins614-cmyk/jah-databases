# Query, Key, Value Signature Formula Database

Every word makes a Query (what I need), Key (what I offer), and Value (my info).

Formula: Q = X W_Q,  K = X W_K,  V = X W_V

Symbols: X is the matrix of token vectors; W_Q, W_K, W_V are learned projection matrices; Q, K, V are the query, key, and value matrices.

Worked example: For one token vector x, q = x W_Q asks 'what am I looking for?', k = x W_K advertises 'what do I contain?', and v = x W_V carries the content that gets copied if attended to.

Variants: Multi-query attention shares one K/V across heads; grouped-query attention shares K/V across groups of heads, shrinking the KV cache.

Pitfalls: Q, K, V are learned projections, not fixed meanings; swapping their roles breaks the trained model.

Place in stack: Inside every attention layer, computed from the layer input X.

Related: Scaled Dot-Product Attention, Multi-Head Attention, KV Cache

By Anonymous of Peace. Free forever.
