"""Demo program for the Universal System Synthesis Generator Database (universal-system-synthesis-generator-signature).
Run: python3 demo-universal-system-synthesis-generator-signature.py
"""
subsystems = 3
components_per_subsystem = 6
total_components = subsystems * components_per_subsystem
divisor = 2
subsystem_pairs = subsystems * (subsystems - 1) // divisor
candidate_syntheses = subsystem_pairs + subsystems
print("subsystems:", subsystems)
print("subsystems minus one:", subsystems - 1)
print("components per subsystem:", components_per_subsystem)
print("divisor:", divisor)
print("total components:", total_components)
print("subsystem pairs:", subsystem_pairs)
print("candidate syntheses:", candidate_syntheses)
