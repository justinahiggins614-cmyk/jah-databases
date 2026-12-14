"""Demo program for the Information Transformation Algebra Generator Database (information-transformation-algebra-generator-signature).
Run: python3 demo-information-transformation-algebra-generator-signature.py
"""
elements = 7
operations_per_element = 6
total_operations = elements * operations_per_element
element_pairs = elements * (elements - 1) // 2
divisor = 2
identity_operations = elements
print("elements:", elements)
print("elements minus one:", elements - 1)
print("operations per element:", operations_per_element)
print("divisor:", divisor)
print("total operations:", total_operations)
print("element pairs:", element_pairs)
print("identity operations:", identity_operations)
