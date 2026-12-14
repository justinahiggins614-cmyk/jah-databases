"""Demo program for the Autonomous Maintenance Robot Designer Database (autonomous-maintenance-robot-designer-signature).
Run: python3 demo-autonomous-maintenance-robot-designer-signature.py
"""
robots = 6
stations = 6
assignments = robots * stations
divisor = 2
robot_pairs = robots * (robots - 1) // divisor
total_work = assignments + robot_pairs
print("robots:", robots)
print("robots minus one:", robots - 1)
print("stations:", stations)
print("divisor:", divisor)
print("assignments:", assignments)
print("robots pairs:", robot_pairs)
print("total work:", total_work)
