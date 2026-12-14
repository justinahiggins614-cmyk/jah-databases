"""Demo program for the Robotic Inspection System Generator Database (robotic-inspection-system-generator-signature).
Run: python3 demo-robotic-inspection-system-generator-signature.py
"""
sensors = 3
zones = 6
inspections = sensors * zones
divisor = 2
zone_pairs = sensors * (sensors - 1) // divisor
total_checks = inspections + zone_pairs
print("sensors:", sensors)
print("sensors minus one:", sensors - 1)
print("zones:", zones)
print("divisor:", divisor)
print("inspections:", inspections)
print("sensors pairs:", zone_pairs)
print("total checks:", total_checks)
