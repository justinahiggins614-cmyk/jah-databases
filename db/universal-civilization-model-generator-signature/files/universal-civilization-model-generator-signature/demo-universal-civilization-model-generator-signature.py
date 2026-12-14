"""Demo program for the Universal Civilization Model Generator Database (universal-civilization-model-generator-signature).
Run: python3 demo-universal-civilization-model-generator-signature.py
"""
cities = 11
citizens_per_city = 1000
total_citizens = cities * citizens_per_city
districts_per_city = 7
total_districts = cities * districts_per_city
divisor = 2
city_pairs = cities * (cities - 1) // divisor
print("cities:", cities)
print("cities minus one:", cities - 1)
print("citizens per city:", citizens_per_city)
print("divisor:", divisor)
print("total citizens:", total_citizens)
print("districts per city:", districts_per_city)
print("total districts:", total_districts)
print("city pairs:", city_pairs)
