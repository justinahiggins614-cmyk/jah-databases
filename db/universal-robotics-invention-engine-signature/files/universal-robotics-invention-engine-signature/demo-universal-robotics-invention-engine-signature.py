"""Demo program for the Universal Robotics Invention Engine Database (universal-robotics-invention-engine-signature).
Run: python3 demo-universal-robotics-invention-engine-signature.py
"""
record_number = 1
print("record number:", record_number)
joints = 2
positions_per_joint = 4
base = positions_per_joint
exponent = joints
poses = base ** exponent
link_one = 14
link_two = 8
reach = link_one + link_two
print("joints:", joints)
print("positions per joint:", positions_per_joint)
print("base:", base)
print("exponent:", exponent)
print("poses:", poses)
print("link one:", link_one)
print("link two:", link_two)
print("reach:", reach)
