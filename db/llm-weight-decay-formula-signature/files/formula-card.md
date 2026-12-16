# Weight Decay Signature Formula Database

Adds a penalty on big weights to prevent overfitting.

Formula: L' = L + lambda * ||W||^2

Symbols: L is the task loss; W is a weight matrix; ||W||^2 is the sum of squared weights; lambda sets penalty strength. In AdamW, decay is applied directly to weights each step instead of through the gradient.

Worked example: With lambda = 0.1, a weight of 2.0 contributes 0.4 to the penalty, pushing training to keep weights small unless they earn their size by reducing loss.

Variants: L2 regularization (through the loss) versus decoupled weight decay (AdamW); decay is usually not applied to biases and normalization gains.

Pitfalls: Too much decay underfits; decay interacts with learning rate and schedule, so it must be tuned together with them.

Place in stack: Part of the optimizer step during training.

Related: Gradient Descent, Layer Normalization

By Anonymous of Peace. Free forever.
