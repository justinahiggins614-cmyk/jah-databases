# Causal Mask Signature Formula Database

Blocks peeking at future words, so it predicts only from the past.

Formula: A = softmax(Q K^T / sqrt(d_k) + M),  M_ij = 0 if j <= i, else -infinity

Symbols: M is the mask matrix; position i may attend to positions j up to i; future positions get minus infinity before softmax, so their weight becomes exactly 0.

Worked example: For 4 tokens, row 1 sees only token 1; row 4 sees all 4. The weight matrix is lower-triangular.

Variants: Encoder models use no causal mask (bidirectional); some decoders use sliding-window masks; prefix-LM masks allow a bidirectional prompt section.

Pitfalls: Forgetting the mask during training leaks the answer and the model learns to copy the future instead of predicting.

Place in stack: Applied inside attention scores before softmax, in decoder LLMs.

Related: Scaled Dot-Product Attention, Next-Token Prediction

By Anonymous of Peace. Free forever.
