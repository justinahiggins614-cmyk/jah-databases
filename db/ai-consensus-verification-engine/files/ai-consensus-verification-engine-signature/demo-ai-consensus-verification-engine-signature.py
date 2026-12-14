"""Demo program for the AI Consensus Verification Engine Database (ai-consensus-verification-engine-signature).
Run: python3 demo-ai-consensus-verification-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
models = 7
questions_per_model = 4
total_votes = models * questions_per_model
dissenting_votes = 0
agreeing_votes = total_votes - dissenting_votes
import math
print("models:", models)
print("questions per model:", questions_per_model)
print("total votes:", total_votes)
print("dissenting votes:", dissenting_votes)
print("agreeing votes:", agreeing_votes)
print("consensus numerator:", agreeing_votes // math.gcd(agreeing_votes, total_votes))
print("consensus denominator:", total_votes // math.gcd(agreeing_votes, total_votes))
print("consensus decimal:", _fmt(1.0))
print("twice agreeing:", 2 * agreeing_votes)
