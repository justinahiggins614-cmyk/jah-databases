# Positional Encoding Signature Formula Database

Sin and cos waves tell the model where each word sits in the sentence.

Formula: PE(pos, 2i) = sin(pos / 10000^(2i/d));  PE(pos, 2i+1) = cos(pos / 10000^(2i/d))

Symbols: pos is the token position; i indexes pairs of dimensions; d is the model width. The encoding is added to the token embedding.

Worked example: Position 0 gives sin(0)=0 and cos(0)=1 in every pair. Position 5 gives a unique wave pattern across dimensions, so attention can tell 'dog bites man' from 'man bites dog'.

Variants: Learned absolute embeddings, RoPE (rotary position embedding, now dominant), and ALiBi (attention bias by distance). RoPE rotates query/key vectors instead of adding waves.

Pitfalls: Sinusoidal encoding extrapolates poorly far beyond trained lengths in some models; RoPE scaling tricks are used to stretch context.

Place in stack: Added to embeddings at the input, or applied inside attention with RoPE.

Related: Token Embeddings, Query Key Value

By Anonymous of Peace. Free forever.
