"""Demo program for the New Material Concept Generator Database (new-material-concept-generator-signature).
Run: python3 demo-new-material-concept-generator-signature.py
"""
record_number = 1
print("record number:", record_number)
total_mass = 600
percent_a = 20
mass_a = total_mass * percent_a // 100
percent_b = 100 - percent_a
mass_b = total_mass - mass_a
divisor = 100
print("total mass:", total_mass)
print("percent of material A:", percent_a)
print("mass of material A:", mass_a)
print("percent of material B:", percent_b)
print("mass of material B:", mass_b)
print("divisor:", divisor)
