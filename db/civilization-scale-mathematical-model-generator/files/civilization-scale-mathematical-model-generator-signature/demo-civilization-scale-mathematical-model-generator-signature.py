"""Demo program for the Civilization-Scale Mathematical Model Generator Database (civilization-scale-mathematical-model-generator-signature).
Run: python3 demo-civilization-scale-mathematical-model-generator-signature.py
"""
cities = 28
districts_per_city = 3
people_per_district = 1000
total_districts = cities * districts_per_city
total_population = total_districts * people_per_district
print("cities:", cities)
print("districts per city:", districts_per_city)
print("total districts:", total_districts)
print("people per district:", people_per_district)
print("total population:", total_population)
