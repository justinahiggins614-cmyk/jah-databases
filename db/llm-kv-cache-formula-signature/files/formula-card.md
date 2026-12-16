# KV Cache Signature Formula Database

Saves past keys and values so each new token is computed faster. [Signature completion: formula supplied in full; source card was partially obscured.]

Formula: K_cache <- concat(K_cache, k_new);  V_cache <- concat(V_cache, v_new);  Attn uses all cached K, V with only the new query q_new. Cache size = 2 * layers * heads_kv * seq_len * d_head * bytes. [Signature completion]

Symbols: During generation each step produces one new token; its key and value are appended to per-layer caches; attention for the new query reads every cached key/value instead of recomputing them for all past tokens. [Signature completion]

Worked example: Without cache, generating token 1000 recomputes keys/values for 999 past tokens. With cache, only the new token's q, k, v are computed and attention reads the stored 999. [Signature completion]

Variants: Grouped-query and multi-query attention shrink the cache; paged attention manages cache memory in blocks; quantized caches store keys/values in fewer bits. [Signature completion]

Pitfalls: Cache memory grows linearly with sequence length, batch, layers, and KV heads, and can exceed model weight memory at long context. [Signature completion]

Place in stack: Inference-time memory in every decoder layer during generation. [Signature completion]

Related: Query Key Value, Multi-Head Attention, Next-Token Prediction

By Anonymous of Peace. Free forever.
