# Token Embeddings Signature Formula Database

Each token becomes a list of numbers that captures its meaning.

Formula: e_i = E[t_i],  e_i in R^d

Symbols: E is the embedding table (vocabulary size by d); t_i is a token id; e_i is its d-dimensional vector; d is the model width.

Worked example: If d = 4 and token id 3797 (' cat') has row [0.21, -0.54, 0.88, 0.03] in E, that row is the token's starting vector. Training moves rows so similar tokens end up near each other.

Variants: Tied input/output embeddings share E with the final projection; some models use separate tables. Embedding width d ranges from hundreds to many thousands.

Pitfalls: Embeddings alone carry no word order; position must be added separately. Rare tokens train less and can stay poorly placed.

Place in stack: Second step: token ids become vectors the transformer can compute with.

Related: Tokenization, Positional Encoding

By Anonymous of Peace. Free forever.
