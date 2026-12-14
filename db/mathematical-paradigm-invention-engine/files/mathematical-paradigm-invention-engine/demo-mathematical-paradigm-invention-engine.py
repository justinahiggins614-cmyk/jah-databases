"""Demo program for the Mathematical Paradigm Invention Engine Database (mathematical-paradigm-invention-engine).
Run: python3 demo-mathematical-paradigm-invention-engine.py
"""
axioms = 3
pairs = axioms * (axioms - 1) // 2
divisor = 2
theorems = pairs + axioms
untested = 0
predictions = theorems - untested
print("axioms:", axioms)
print("axioms minus one:", axioms - 1)
print("divisor:", divisor)
print("pairs:", pairs)
print("theorems:", theorems)
print("untested:", untested)
print("predictions:", predictions)
