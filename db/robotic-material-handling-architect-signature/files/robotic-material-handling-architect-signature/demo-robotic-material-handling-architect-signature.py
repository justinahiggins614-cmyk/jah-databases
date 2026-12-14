"""Demo program for the Robotic Material Handling Architect Database (robotic-material-handling-architect-signature).
Run: python3 demo-robotic-material-handling-architect-signature.py
"""
items = 31
bins = 3
items_per_bin = items // bins
remainder_items = items % bins
carry_per_trip = 8
trips = (items + carry_per_trip - 1) // carry_per_trip
last_trip_load = items - (trips - 1) * carry_per_trip
print("items:", items)
print("bins:", bins)
print("items per bin:", items_per_bin)
print("remainder items:", remainder_items)
print("carry per trip:", carry_per_trip)
print("trips:", trips)
print("last trip load:", last_trip_load)
