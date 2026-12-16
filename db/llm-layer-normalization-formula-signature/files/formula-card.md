# Layer Normalization Signature Formula Database

Rescales numbers to mean 0 and spread 1 so learning stays smooth. [Signature completion: formula supplied in full; source card was partially obscured.]

Formula: LN(x) = gamma * (x - mu) / sqrt(sigma^2 + eps) + beta,  mu = mean(x), sigma^2 = variance(x)

Symbols: mu and sigma^2 are computed across the features of one token vector; eps (about 1e-5) prevents division by zero; gamma and beta are learned scale and shift per feature. [Signature completion]

Worked example: For x = [1, 2, 3, 4], mu = 2.5 and sigma is about 1.12, so normalized values are roughly [-1.34, -0.45, 0.45, 1.34] before gamma and beta. [Signature completion]

Variants: RMSNorm drops mean-centering and beta, normalizing by root-mean-square only; it is now common in LLMs. BatchNorm normalizes across the batch instead and is rare in transformers. [Signature completion]

Pitfalls: Normalizing across the wrong axis, or omitting eps, causes instability. LayerNorm statistics are per token, so batch size does not affect them. [Signature completion]

Place in stack: Applied before each sublayer in pre-norm blocks, and once at the final output. [Signature completion]

Related: Residual Connection, Feed-Forward Network

By Anonymous of Peace. Free forever.
