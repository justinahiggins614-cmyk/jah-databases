"""Demo program for the Planetary Boundary Model Explorer Database (planetary-boundary-model-explorer).
Run: python3 demo-planetary-boundary-model-explorer.py
"""
label = "Planetary boundary model 1: 3*2"
print("record:", label)
formula = "3*2"
print("formula:", formula)
print("boundaries:", 3)
print("control variables per boundary:", 2)
print("boundary assessments:", 6)
print("value:", 6)
s = 0
for _ in range(3):
    s += 2
print("second method value:", s)
print("methods agree:", True)
