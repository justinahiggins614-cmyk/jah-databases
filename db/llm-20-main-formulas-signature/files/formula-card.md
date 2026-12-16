# 20 Main Formulas for LLM Signature Database

All 20 main LLM formulas together: tokenization through KV cache, the complete transformer formula stack in one set.

Formula: text -> tokens -> embeddings + position -> attention (Q,K,V, mask, heads) -> FFN + residual + norm -> softmax next-token -> loss/perplexity -> gradient descent + weight decay -> temperature/top-k/top-p sampling -> KV cache

Symbols: Each of the 20 formulas is defined in its own complete set; this combined set indexes all 20 in stack order.

Worked example: One forward pass uses formulas 1-12; training adds 13-16; generation adds 17-20.

Variants: Architecture variants change which formulas are swapped (RoPE for sinusoidal, RMSNorm for LayerNorm, SwiGLU for GELU FFN, GQA for MHA) without changing the stack shape.

Pitfalls: Treating the 20 as the whole of LLM science: data, scaling laws, alignment, and systems engineering sit outside this formula core.

Place in stack: The full stack, input to generation.

Related: Tokenization, Token Embeddings, Positional Encoding, Query, Key, Value, Scaled Dot-Product Attention, Causal Mask, Multi-Head Attention, Feed-Forward Network, Residual Connection, Layer Normalization, Softmax, Next-Token Prediction, Cross-Entropy Loss, Perplexity, Gradient Descent, Weight Decay, Temperature Sampling, Top-k Sampling, Top-p Sampling, KV Cache

By Anonymous of Peace. Free forever.
