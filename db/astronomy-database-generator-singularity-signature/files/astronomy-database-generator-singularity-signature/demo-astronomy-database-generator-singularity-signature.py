"""Demo program for the Astronomy Database Generator Database (astronomy-database-generator-singularity-signature).
Run: python3 demo-astronomy-database-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 stars")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 stars: 46 rich stars and 54 plain stars; 0 on a server")
print("The generator reads 3 stars")

