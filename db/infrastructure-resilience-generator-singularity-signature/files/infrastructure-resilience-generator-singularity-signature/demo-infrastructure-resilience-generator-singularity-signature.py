"""Demo program for the Infrastructure Resilience Generator Database (infrastructure-resilience-generator-singularity-signature).
Run: python3 demo-infrastructure-resilience-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 systems")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 systems: 46 rich systems and 54 plain systems; 0 on a server")
print("The generator reads 3 systems")

