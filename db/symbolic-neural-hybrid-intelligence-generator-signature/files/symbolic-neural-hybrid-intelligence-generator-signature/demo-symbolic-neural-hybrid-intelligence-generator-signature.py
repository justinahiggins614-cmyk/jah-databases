"""Demo program for the Symbolic-Neural Hybrid Intelligence Generator Database (symbolic-neural-hybrid-intelligence-generator-signature).
Run: python3 demo-symbolic-neural-hybrid-intelligence-generator-signature.py
"""
symbols = 4
neurons = 6
weights = symbols * neurons
divisor = 2
symbol_pairs = symbols * (symbols - 1) // divisor
hybrid_operations = weights + symbol_pairs
print("symbols:", symbols)
print("symbols minus one:", symbols - 1)
print("neurons:", neurons)
print("divisor:", divisor)
print("weights:", weights)
print("symbols pairs:", symbol_pairs)
print("hybrid operations:", hybrid_operations)
