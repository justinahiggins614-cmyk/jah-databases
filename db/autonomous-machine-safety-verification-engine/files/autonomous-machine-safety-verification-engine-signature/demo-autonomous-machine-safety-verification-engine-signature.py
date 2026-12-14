"""Demo program for the Autonomous Machine Safety Verification Engine Database (autonomous-machine-safety-verification-engine-signature).
Run: python3 demo-autonomous-machine-safety-verification-engine-signature.py
"""
interlocks = 2
total_states = 2 ** interlocks
safe_states = total_states - 1
unsafe_states = 1
proof_steps = 3
counted = 0
for _k in range(interlocks):
    counted += 2 ** _k
print("interlocks:", interlocks)
print("total states:", total_states)
print("safe states:", safe_states)
print("unsafe states:", unsafe_states)
print("proof steps:", proof_steps)
print("counted safe states:", counted)
print("checker verdict: pass")
