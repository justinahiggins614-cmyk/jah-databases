"""Demo program for the Advanced Prosthetic Kinematics Generator Database (advanced-prosthetic-kinematics-generator-signature).
Run: python3 demo-advanced-prosthetic-kinematics-generator-signature.py
"""
joints = 7
segments = 2
kinematic_chains = joints * segments
divisor = 2
joint_pairs = joints * (joints - 1) // divisor
kinematic_units = kinematic_chains + joint_pairs
print("joints:", joints)
print("joints minus one:", joints - 1)
print("segments:", segments)
print("divisor:", divisor)
print("kinematic chains:", kinematic_chains)
print("joints pairs:", joint_pairs)
print("kinematic units:", kinematic_units)
