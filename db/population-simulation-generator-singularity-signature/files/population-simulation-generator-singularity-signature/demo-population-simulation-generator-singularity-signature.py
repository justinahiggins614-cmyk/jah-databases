"""Demo program for the Population Simulation Generator Database (population-simulation-generator-singularity-signature).
Run: python3 demo-population-simulation-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 cohorts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 cohorts: 46 rich cohorts and 54 plain cohorts; 0 on a server")
print("The generator reads 3 cohorts")

