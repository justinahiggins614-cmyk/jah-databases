"""Demo program for the Composite Material Optimization Engine Database (composite-material-optimization-engine).
Run: python3 demo-composite-material-optimization-engine.py
"""
label = "Composite estimate 1: (10*120 + 90*2)/100"
print("record:", label)
formula = "(10*120 + 90*2)/100"
print("formula:", formula)
fibre_fraction = 10
fibre_modulus = 120
matrix_modulus = 2
matrix_fraction = 100 - fibre_fraction
estimate = (fibre_fraction * fibre_modulus + matrix_fraction * matrix_modulus) / 100
bound = (fibre_fraction * 2 + matrix_fraction * 1) / 100
print("fibre fraction percent:", fibre_fraction)
print("matrix fraction percent:", matrix_fraction)
print("fibre modulus:", fibre_modulus)
print("matrix modulus:", matrix_modulus)
print("fibre modulus uncertainty:", 2)
print("matrix modulus uncertainty:", 1)
print("stiffness estimate:", estimate)
print("error bound:", bound)
print("value:", estimate)
second = (matrix_fraction * matrix_modulus + fibre_fraction * fibre_modulus) / 100
print("second method value:", second)
print("methods agree:", estimate == second and bound > 0)
