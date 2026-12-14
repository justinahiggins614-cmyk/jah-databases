"""Demo program for the Telescope Observation Generator Database (telescope-observation-generator-singularity-signature).
Run: python3 demo-telescope-observation-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 observations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 observations: 46 rich observations and 54 plain observations; 0 on a server")
print("The generator reads 3 observations")

