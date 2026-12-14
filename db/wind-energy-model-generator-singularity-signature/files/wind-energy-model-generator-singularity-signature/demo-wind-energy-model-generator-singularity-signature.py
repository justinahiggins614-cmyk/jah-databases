"""Demo program for the Wind Energy Model Generator Database (wind-energy-model-generator-singularity-signature).
Run: python3 demo-wind-energy-model-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 turbines")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 turbines: 46 rich turbines and 54 plain turbines; 0 on a server")
print("The generator reads 3 turbines")

