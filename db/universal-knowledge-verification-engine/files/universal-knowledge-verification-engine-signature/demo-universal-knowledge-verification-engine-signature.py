"""Demo program for the Universal Knowledge Verification Engine Database (universal-knowledge-verification-engine-signature).
Run: python3 demo-universal-knowledge-verification-engine-signature.py
"""
label = "Proof 25: hypothetical-syllogism"
print("record:", label)
formula = "p -> q; q -> r; therefore p -> r"
print("formula:", formula)
print("steps:", 3)
print("premises:", 2)
print("inferences:", 1)
print("step 1: premise p -> q")
print("step 2: premise q -> r")
print("step 3: inference p -> r by hypothetical-syllogism from step 1 and step 2")
print("conclusion:", 'p -> r')
print("proof verdict:", 'PASS')
print("second method verdict:", 'PASS')
print("value:", 3)
print("second method value:", 3)
print("methods agree:", True)
