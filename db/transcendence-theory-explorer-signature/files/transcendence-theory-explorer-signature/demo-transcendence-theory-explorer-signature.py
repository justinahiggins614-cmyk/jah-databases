"""Demo program for the Transcendence Theory Explorer Database (transcendence-theory-explorer-signature).
Run: python3 demo-transcendence-theory-explorer-signature.py
"""
label = "Transcendence approximation of e with denominator bound 140"
print("record:", label)
formula = "best_convergent_q(e, 140)"
print("formula:", formula)
import math
alpha = math.e
B = 140
terms = []
x = alpha
for _ in range(20):
    a = math.floor(x)
    terms.append(a)
    f = x - a
    if f < 1e-15: break
    x = 1.0 / f
pn2, pn1 = 0, 1
qn2, qn1 = 1, 0
conv = []
for a in terms:
    p = a*pn1 + pn2
    q = a*qn1 + qn2
    conv.append((p, q))
    pn2, pn1 = pn1, p
    qn2, qn1 = qn1, q
cand = [(p, q) for p, q in conv if q <= B]
p, q = cand[-1]
err = abs(alpha - p / q)
qual = q * q * err
idx = conv.index((p, q))
trunc = terms[:idx + 1]
num, den = trunc[-1], 1
for a in reversed(trunc[:-1]):
    num, den = a*num + den, num
p2, q2 = num, den
err2 = abs(alpha - p2 / q2)
print("constant:", "e")
print("denominator bound:", B)
print("numerator:", p)
print("denominator:", q)
print("error:", err)
print("approximation quality:", qual)
print("numerator second method:", p2)
print("denominator second method:", q2)
print("error second method:", err2)
print("value:", q)
print("second method value:", q2)
print("methods agree:", p == p2 and q == q2)
