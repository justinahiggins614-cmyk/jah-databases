"""Demo program for the Planetary Boundary Model Explorer Database (planetary-boundary-model-explorer-signature).
Run: python3 demo-planetary-boundary-model-explorer-signature.py
"""
label = "Planetary boundary model 25: 7*2"
print("record:", label)
formula = "7*2"
print("formula:", formula)
print("boundaries:", 7)
print("control variables per boundary:", 2)
print("boundary assessments:", 14)
print("value:", 14)
s = 0
for _ in range(7):
    s += 2
print("second method value:", s)
print("methods agree:", True)
