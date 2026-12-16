# Next-Token Prediction Signature Formula Database

Softmax over the whole vocabulary picks the likeliest next word.

Formula: P(t_{n+1} | t_1..t_n) = softmax(z_n)

Symbols: z_n is the logit vector at the last position, one score per vocabulary token; softmax gives the probability of every possible next token given all previous tokens.

Worked example: After 'The cat is', the model might give ' sleeping' 0.40, ' sitting' 0.25, ' running' 0.10, and the rest spread over the vocabulary.

Variants: Training maximizes the probability of the true next token at every position at once (teacher forcing); generation samples or greedily picks one token, appends it, and repeats.

Pitfalls: The model predicts tokens, not words or facts; a high-probability continuation can still be wrong.

Place in stack: The training objective and the generation loop of every decoder LLM.

Related: Softmax, Cross-Entropy Loss, Tokenization

By Anonymous of Peace. Free forever.
