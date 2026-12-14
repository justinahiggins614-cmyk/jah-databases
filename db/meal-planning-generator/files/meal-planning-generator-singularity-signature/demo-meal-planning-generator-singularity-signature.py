"""Demo program for the Meal Planning Generator Database (meal-planning-generator-singularity-signature).
Run: python3 demo-meal-planning-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 meals")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 meals: 46 rich meals and 54 plain meals; 0 on a server")
print("The generator reads 3 meals")

