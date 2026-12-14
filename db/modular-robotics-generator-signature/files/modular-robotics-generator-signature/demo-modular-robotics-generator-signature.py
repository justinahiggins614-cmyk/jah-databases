"""Demo program for the Modular Robotics Generator Database (modular-robotics-generator-signature).
Run: python3 demo-modular-robotics-generator-signature.py
"""
import math
modules = 5
sides_per_module = 4
total_faces = modules * sides_per_module
orientations = 1
arrangements = math.factorial(modules)
total_assemblies = arrangements * orientations
print("modules:", modules)
print("sides per module:", sides_per_module)
print("total faces:", total_faces)
print("orientations:", orientations)
print("arrangements:", arrangements)
print("total assemblies:", total_assemblies)
