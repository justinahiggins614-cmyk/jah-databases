"""Demo program for the Soft Robotics Geometry Inventor Database (soft-robotics-geometry-inventor).
Run: python3 demo-soft-robotics-geometry-inventor.py
"""
segments = 2
length_per_segment = 3
total_length = segments * length_per_segment
bend_per_segment = 5
total_bend = segments * bend_per_segment
joints = segments - 1
first_joint = 1
print("segments:", segments)
print("length per segment:", length_per_segment)
print("total length:", total_length)
print("bend per segment:", bend_per_segment)
print("total bend:", total_bend)
print("joints:", joints)
print("first joint:", first_joint)
