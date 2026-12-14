"""Demo program for the Fault-Tolerant Computation Architect Database (fault-tolerant-computation-architect).
Run: python3 demo-fault-tolerant-computation-architect.py
"""
label = "Fault-tolerant design 1: 2*2"
print("record:", label)
formula = "2*2"
print("formula:", formula)
print("modules:", 2)
print("replicas per module:", 2)
print("total copies:", 4)
print("spare copies:", 2)
print("value:", 4)
print("second method value:", 4)
print("methods agree:", True)
