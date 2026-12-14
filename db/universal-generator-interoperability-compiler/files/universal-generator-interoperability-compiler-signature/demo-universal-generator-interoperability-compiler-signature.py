"""Demo program for the Universal Generator Interoperability Compiler Database (universal-generator-interoperability-compiler-signature).
Run: python3 demo-universal-generator-interoperability-compiler-signature.py
"""
generators = 6
interfaces_per_generator = 6
total_interfaces = generators * interfaces_per_generator
generator_pairs = generators * (generators - 1) // 2
divisor = 2
adapters_per_pair = 2
total_adapters = generator_pairs * adapters_per_pair
tests_per_adapter = 2
total_tests = total_adapters * tests_per_adapter
print("generators:", generators)
print("generators minus one:", generators - 1)
print("interfaces per generator:", interfaces_per_generator)
print("total interfaces:", total_interfaces)
print("divisor:", divisor)
print("generator pairs:", generator_pairs)
print("adapters per pair:", adapters_per_pair)
print("total adapters:", total_adapters)
print("tests per adapter:", tests_per_adapter)
print("total tests:", total_tests)
