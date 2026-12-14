"""Demo program for the Space Weather Impact Generator Database (space-weather-impact-generator-singularity-signature).
Run: python3 demo-space-weather-impact-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 storms")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 storms: 46 rich storms and 54 plain storms; 0 on a server")
print("The generator reads 3 storms")

