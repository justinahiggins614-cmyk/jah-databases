# Perplexity Signature Formula Database

How surprised the model is by real text. Lower is better.

Formula: PPL = exp( -(1/N) sum_{i=1..N} log p_i )

Symbols: p_i is the probability the model assigned to the actual i-th token; the average negative log probability is exponentiated, giving the effective number of equally likely choices at each step.

Worked example: Perplexity 10 means the model is as uncertain as if choosing uniformly among 10 tokens each step. Perplexity 1 would be perfect prediction.

Variants: Perplexity is exp(cross-entropy) when loss uses natural log; bits-per-token uses log base 2. Scores depend on tokenizer, so cross-model comparison needs care.

Pitfalls: A model can have low perplexity on text it memorized; held-out test text is required for honest measurement.

Place in stack: Evaluation metric derived directly from cross-entropy loss.

Related: Cross-Entropy Loss, Next-Token Prediction

By Anonymous of Peace. Free forever.
