# Scaled Dot-Product Attention Signature Formula Database

Compares queries with keys to decide which words to focus on.

Formula: Attn(Q,K,V) = softmax(Q K^T / sqrt(d_k)) V

Symbols: Q K^T scores every query against every key; d_k is the key dimension; dividing by sqrt(d_k) keeps scores from growing too large; softmax turns scores into weights that sum to 1; weights mix the values V.

Worked example: If a query scores keys [2.0, 1.0, 0.0] after scaling, softmax gives roughly [0.67, 0.24, 0.09], so the output is mostly the first value vector.

Variants: FlashAttention computes the same result faster with less memory; sliding-window and sparse attention restrict which keys each query may see.

Pitfalls: Without the sqrt(d_k) scaling, large dot products push softmax into flat-gradient regions and training stalls.

Place in stack: The core mixing operation of every transformer layer.

Related: Query Key Value, Causal Mask, Softmax

By Anonymous of Peace. Free forever.
