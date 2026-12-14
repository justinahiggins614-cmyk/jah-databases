"""Demo program for the Secret Door Generator Database (secret-door-generator-singularity-signature).
Run: python3 demo-secret-door-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 doors")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 doors: 46 rich doors and 54 plain doors; 0 on a server")
print("The generator reads 3 doors")

