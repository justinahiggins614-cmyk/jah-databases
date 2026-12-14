"""Demo program for the Geometric Langlands Research Assistant Database (geometric-langlands-research-assistant).
Run: python3 demo-geometric-langlands-research-assistant.py
"""
weight = 16
divisor = 12
quotient = weight // divisor
remainder = weight % divisor
adjustment = 1 if remainder == 2 else 0
dimension = quotient - adjustment
dimension_by_division = (weight - remainder) // divisor - adjustment
hecke_operators = 2
total_checks = dimension * hecke_operators
print("weight:", weight)
print("divisor:", divisor)
print("quotient:", quotient)
print("remainder:", remainder)
print("adjustment:", adjustment)
print("dimension:", dimension)
print("dimension by division:", dimension_by_division)
print("hecke operators:", hecke_operators)
print("total checks:", total_checks)
