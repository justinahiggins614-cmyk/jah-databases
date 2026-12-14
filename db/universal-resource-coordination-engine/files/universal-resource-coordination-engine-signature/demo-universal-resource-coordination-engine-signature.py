"""Demo program for the Universal Resource Coordination Engine Database (universal-resource-coordination-engine-signature).
Run: python3 demo-universal-resource-coordination-engine-signature.py
"""
depots = 4
units_per_depot = 125
total_units = depots * units_per_depot
routes_per_depot = 2
total_routes = depots * routes_per_depot
divisor = 2
depot_pairs = depots * (depots - 1) // divisor
print("depots:", depots)
print("depots minus one:", depots - 1)
print("units per depot:", units_per_depot)
print("divisor:", divisor)
print("total units:", total_units)
print("routes per depot:", routes_per_depot)
print("total routes:", total_routes)
print("depot pairs:", depot_pairs)
