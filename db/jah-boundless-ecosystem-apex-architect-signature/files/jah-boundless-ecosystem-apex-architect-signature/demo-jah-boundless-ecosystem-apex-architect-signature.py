"""Demo program for the JAH Boundless Ecosystem Apex Architect Database (jah-boundless-ecosystem-apex-architect-signature).
Run: python3 demo-jah-boundless-ecosystem-apex-architect-signature.py
"""
generators = 3
assets_per_generator = 8
total_assets = generators * assets_per_generator
generator_links = generators * (generators - 1) // 2
divisor = 2
registry_entries = total_assets + generator_links
print("generators:", generators)
print("generators minus one:", generators - 1)
print("assets per generator:", assets_per_generator)
print("divisor:", divisor)
print("total assets:", total_assets)
print("generator links:", generator_links)
print("registry entries:", registry_entries)
