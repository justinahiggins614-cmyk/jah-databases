"""Demo program for the Planetary Energy Infrastructure Generator Database (planetary-energy-infrastructure-generator-signature).
Run: python3 demo-planetary-energy-infrastructure-generator-signature.py
"""
plants = 3
megawatts_per_plant = 100
generation = plants * megawatts_per_plant
habitats = 2
megawatts_per_habitat = 20
demand = habitats * megawatts_per_habitat
surplus = generation - demand
print("plants:", plants)
print("megawatts per plant:", megawatts_per_plant)
print("total generation:", generation)
print("habitats:", habitats)
print("megawatts per habitat:", megawatts_per_habitat)
print("total demand:", demand)
print("surplus:", surplus)
