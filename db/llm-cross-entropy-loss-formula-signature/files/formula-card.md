# Cross-Entropy Loss Signature Formula Database

Punishes the model when the true word gets a low probability.

Formula: L = - sum_{i=1..K} y_i log(p_i)  =  -log(p_true) for one-hot targets

Symbols: y is the one-hot target (1 for the true token, 0 else); p_i is the predicted probability; only the true token's term survives, so loss is minus the log probability of the correct next token.

Worked example: If p_true = 0.9, loss is about 0.105. If p_true = 0.1, loss is about 2.30. If p_true = 0.01, loss is about 4.61. Confident wrong answers are punished hard.

Variants: Label smoothing softens targets; focal loss down-weights easy examples; sequence loss averages per-token cross-entropy.

Pitfalls: Loss values are only comparable under the same tokenizer and vocabulary; lower loss does not guarantee truthful text.

Place in stack: Computed at every position during training; gradients flow back through the whole network.

Related: Next-Token Prediction, Perplexity, Gradient Descent

By Anonymous of Peace. Free forever.
