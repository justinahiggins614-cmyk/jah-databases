# Gradient Descent Signature Formula Database

Nudges the weights downhill to make the loss smaller.

Formula: theta <- theta - eta * grad_theta L

Symbols: theta is all model weights; L is the loss; grad_theta L points uphill in weight space; eta is the learning rate controlling step size; the update steps opposite the gradient.

Worked example: If a weight's gradient is 0.5 and eta is 0.01, the weight decreases by 0.005. Repeated over billions of tokens, these nudges shape the model.

Variants: SGD with momentum, Adam, and AdamW adapt per-weight step sizes; learning-rate schedules warm up then decay. AdamW is the standard LLM optimizer.

Pitfalls: Too large a learning rate diverges; too small trains forever. Gradient clipping caps update size to prevent spikes.

Place in stack: The training loop update applied after every batch.

Related: Cross-Entropy Loss, Weight Decay

By Anonymous of Peace. Free forever.
