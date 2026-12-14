"""Demo program for the Universal Technology Invention Engine Database (universal-technology-invention-engine-signature).
Run: python3 demo-universal-technology-invention-engine-signature.py
"""
record_number = 1
print("record number:", record_number)
primitives = 10
minus_one = primitives - 1
minus_two = primitives - 2
subtract_one = 1
subtract_two = 2
product_pairs = primitives * minus_one
divisor_two = 2
pairs = product_pairs // divisor_two
product_triples = primitives * minus_one * minus_two
divisor_six = 6
triples = product_triples // divisor_six
total = pairs + triples
print("primitives:", primitives)
print("minus one:", minus_one)
print("minus two:", minus_two)
print("subtract one:", subtract_one)
print("subtract two:", subtract_two)
print("product pairs:", product_pairs)
print("divisor two:", divisor_two)
print("pairs:", pairs)
print("product triples:", product_triples)
print("divisor six:", divisor_six)
print("triples:", triples)
print("total:", total)
