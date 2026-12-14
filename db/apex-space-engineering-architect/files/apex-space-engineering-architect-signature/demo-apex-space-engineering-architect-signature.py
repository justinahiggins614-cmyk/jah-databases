"""Demo program for the Apex Space Engineering Architect Database (apex-space-engineering-architect-signature).
Run: python3 demo-apex-space-engineering-architect-signature.py
"""
modules = 7
mass_per_module = 400
total_mass = modules * mass_per_module
divisor = 2
joints = modules * (modules - 1) // divisor
struts_per_module = 3
total_struts = modules * struts_per_module
print("modules:", modules)
print("modules minus one:", modules - 1)
print("mass per module:", mass_per_module)
print("divisor:", divisor)
print("total mass:", total_mass)
print("joints:", joints)
print("struts per module:", struts_per_module)
print("total struts:", total_struts)
