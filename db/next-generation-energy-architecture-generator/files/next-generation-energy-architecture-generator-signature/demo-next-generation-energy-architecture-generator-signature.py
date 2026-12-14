"""Demo program for the Next-Generation Energy Architecture Generator Database (next-generation-energy-architecture-generator-signature).
Run: python3 demo-next-generation-energy-architecture-generator-signature.py
"""
record_number = 1
print("record number:", record_number)
panels = 10
watts_per_panel = 200
total_watts = panels * watts_per_panel
sun_hours = 8
energy = total_watts * sun_hours
storage_multiplier = 2
storage_capacity = energy * storage_multiplier
days_of_storage = storage_multiplier
print("panels:", panels)
print("watts per panel:", watts_per_panel)
print("total watts:", total_watts)
print("sun hours:", sun_hours)
print("energy:", energy)
print("storage multiplier:", storage_multiplier)
print("storage capacity:", storage_capacity)
print("days of storage:", days_of_storage)
