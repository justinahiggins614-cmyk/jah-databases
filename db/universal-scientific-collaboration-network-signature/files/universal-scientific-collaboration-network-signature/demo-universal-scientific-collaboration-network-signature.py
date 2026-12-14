"""Demo program for the Universal Scientific Collaboration Network Database (universal-scientific-collaboration-network-signature).
Run: python3 demo-universal-scientific-collaboration-network-signature.py
"""
researchers = 30
institutions = 2
joint_projects = researchers * institutions
divisor = 2
collaboration_pairs = researchers * (researchers - 1) // divisor
print("researchers:", researchers)
print("researchers minus one:", researchers - 1)
print("institutions:", institutions)
print("divisor:", divisor)
print("joint projects:", joint_projects)
print("collaboration pairs:", collaboration_pairs)
