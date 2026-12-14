"""Demo program for the Multi-Scale Reasoning Architecture Generator Database (multi-scale-reasoning-architecture-generator-signature).
Run: python3 demo-multi-scale-reasoning-architecture-generator-signature.py
"""
levels = 6
base_facts = 9
scale_factor = 2
growth_power = scale_factor ** (levels - 1)
total_facts = base_facts * growth_power
steps_per_fact = 2
total_steps = total_facts * steps_per_fact
print("levels:", levels)
print("levels minus one:", levels - 1)
print("base facts:", base_facts)
print("scale factor:", scale_factor)
print("growth power:", growth_power)
print("total facts:", total_facts)
print("steps per fact:", steps_per_fact)
print("total steps:", total_steps)
