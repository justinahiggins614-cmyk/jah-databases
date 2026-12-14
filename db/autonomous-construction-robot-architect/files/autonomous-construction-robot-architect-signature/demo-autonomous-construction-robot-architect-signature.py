"""Demo program for the Autonomous Construction Robot Architect Database (autonomous-construction-robot-architect-signature).
Run: python3 demo-autonomous-construction-robot-architect-signature.py
"""
robots = 2
blocks_per_hour = 6
hours = 6
total_blocks = robots * blocks_per_hour * hours
blocks_per_structure = 10
structures = total_blocks // blocks_per_structure
leftover_blocks = total_blocks % blocks_per_structure
print("robots:", robots)
print("blocks per hour:", blocks_per_hour)
print("hours:", hours)
print("total blocks:", total_blocks)
print("blocks per structure:", blocks_per_structure)
print("structures:", structures)
print("leftover blocks:", leftover_blocks)
