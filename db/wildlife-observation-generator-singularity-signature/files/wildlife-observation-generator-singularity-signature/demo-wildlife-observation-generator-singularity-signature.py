"""Demo program for the Wildlife Observation Generator Database (wildlife-observation-generator-singularity-signature).
Run: python3 demo-wildlife-observation-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 sightings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 sightings: 46 rich sightings and 54 plain sightings; 0 on a server")
print("The generator reads 3 sightings")

