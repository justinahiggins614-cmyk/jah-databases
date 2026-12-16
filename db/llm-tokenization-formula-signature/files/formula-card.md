# Tokenization Signature Formula Database

Chops text into small pieces (tokens) so the model can read it.

Formula: text -> [t1, t2, ..., tn], each ti an integer id from a fixed vocabulary

Symbols: t_i is the i-th token id; n is the sequence length; the vocabulary maps every token piece to one integer.

Worked example: The sentence 'The cat is sleeping' might split into ['The', ' cat', ' is', ' sleeping'] and then into ids such as [464, 3797, 318, 10440]. Common words stay whole; rare words split into subword pieces.

Variants: Byte-pair encoding (BPE), WordPiece, Unigram/SentencePiece, and byte-level tokenization. Modern LLMs mostly use BPE variants trained on large corpora.

Pitfalls: Token counts are not word counts; numbers, code, and non-English text often split into many tokens. The same text tokenizes differently under different vocabularies.

Place in stack: First step of the stack: raw text becomes token ids before embeddings.

Related: Token Embeddings, Next-Token Prediction

By Anonymous of Peace. Free forever.
