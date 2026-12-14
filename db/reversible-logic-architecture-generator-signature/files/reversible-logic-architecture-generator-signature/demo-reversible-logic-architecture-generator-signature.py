"""Demo program for the Reversible Logic Architecture Generator Database (reversible-logic-architecture-generator-signature).
Run: python3 demo-reversible-logic-architecture-generator-signature.py
"""
inputs = 6
gates = 3
ancilla = 1
lines = inputs + ancilla
operations = gates * lines
divisor = 2
gate_pairs = gates * (gates - 1) // divisor
print("inputs:", inputs)
print("gates:", gates)
print("gates minus one:", gates - 1)
print("ancilla:", ancilla)
print("divisor:", divisor)
print("lines:", lines)
print("operations:", operations)
print("gate pairs:", gate_pairs)
