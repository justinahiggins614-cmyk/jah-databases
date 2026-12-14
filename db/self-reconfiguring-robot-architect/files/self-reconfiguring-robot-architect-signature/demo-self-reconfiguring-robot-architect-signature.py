"""Demo program for the Self-Reconfiguring Robot Architect Database (self-reconfiguring-robot-architect-signature).
Run: python3 demo-self-reconfiguring-robot-architect-signature.py
"""
modules = 3
ports_per_module = 2
total_ports = modules * ports_per_module
orientations_per_module = 2
links = modules - 1
configurations = 2 ** modules
first_module = 1
print("modules:", modules)
print("ports per module:", ports_per_module)
print("total ports:", total_ports)
print("orientations per module:", orientations_per_module)
print("links:", links)
print("configurations:", configurations)
print("first module:", first_module)
