"""Demo program for the Accessible Travel Planner Database (accessible-travel-planner-generator-singularity-signature).
Run: python3 demo-accessible-travel-planner-generator-singularity-signature.py
"""
days = 3
stops_a_day = 5
km_a_day = 42
total_stops = days * stops_a_day
total_km = days * km_a_day
cost = total_km * 2
print(f"{days} days, {total_stops} stops, {total_km} km, ${cost} in total; {km_a_day} km a day; {stops_a_day} stops a day")
