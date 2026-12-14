"""Demo program for the Bio-Inspired Locomotion Inventor Database (bio-inspired-locomotion-inventor-signature).
Run: python3 demo-bio-inspired-locomotion-inventor-signature.py
"""
legs = 6
joints_per_leg = 5
total_joints = legs * joints_per_leg
divisor = 2
leg_pairs = legs * (legs - 1) // divisor
gait_steps = total_joints + leg_pairs
print("legs:", legs)
print("legs minus one:", legs - 1)
print("joints per leg:", joints_per_leg)
print("divisor:", divisor)
print("total joints:", total_joints)
print("legs pairs:", leg_pairs)
print("gait steps:", gait_steps)
