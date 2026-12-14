"""Demo program for the Universal Systems Interoperability Engine Database (universal-systems-interoperability-engine-signature).
Run: python3 demo-universal-systems-interoperability-engine-signature.py
"""
systems = 29
adapters_per_interface = 2
divisor = 2
interfaces = systems * (systems - 1) // divisor
total_adapters = interfaces * adapters_per_interface
print("systems:", systems)
print("systems minus one:", systems - 1)
print("divisor:", divisor)
print("interfaces:", interfaces)
print("adapters per interface:", adapters_per_interface)
print("total adapters:", total_adapters)
