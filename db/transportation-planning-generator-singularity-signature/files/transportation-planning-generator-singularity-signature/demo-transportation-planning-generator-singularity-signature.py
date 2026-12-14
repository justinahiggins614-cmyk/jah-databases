"""Demo program for the Transportation Planning Generator Database (transportation-planning-generator-singularity-signature).
Run: python3 demo-transportation-planning-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 trips")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 trips: 46 rich trips and 54 plain trips; 0 on a server")
print("The generator reads 3 trips")

