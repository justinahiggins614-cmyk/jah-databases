"""Demo program for the Explainable Decision Architecture Inventor Database (explainable-decision-architecture-inventor-signature).
Run: python3 demo-explainable-decision-architecture-inventor-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
decisions = 8
reasons_per_decision = 2
total_reasons = decisions * reasons_per_decision
evidence_per_reason = 7
total_evidence = total_reasons * evidence_per_reason
unexplained_decisions = 0
explained_decisions = decisions - unexplained_decisions
import math
print("decisions:", decisions)
print("reasons per decision:", reasons_per_decision)
print("total reasons:", total_reasons)
print("evidence per reason:", evidence_per_reason)
print("total evidence:", total_evidence)
print("unexplained decisions:", unexplained_decisions)
print("explained decisions:", explained_decisions)
print("explained numerator:", explained_decisions // math.gcd(explained_decisions, decisions))
print("explained denominator:", decisions // math.gcd(explained_decisions, decisions))
print("explained decimal:", _fmt(1.0))
