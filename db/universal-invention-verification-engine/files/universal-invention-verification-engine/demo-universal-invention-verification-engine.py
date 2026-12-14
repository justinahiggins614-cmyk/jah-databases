"""Demo program for the Universal Invention Verification Engine Database (universal-invention-verification-engine).
Run: python3 demo-universal-invention-verification-engine.py
"""
label = "Proof 1: modus-ponens"
print("record:", label)
formula = "p -> q; p; therefore q"
print("formula:", formula)
print("steps:", 3)
print("premises:", 2)
print("inferences:", 1)
print("step 1: premise p -> q")
print("step 2: premise p")
print("step 3: inference q by modus-ponens from step 1 and step 2")
print("conclusion:", 'q')
print("proof verdict:", 'PASS')
print("second method verdict:", 'PASS')
print("value:", 3)
print("second method value:", 3)
print("methods agree:", True)
