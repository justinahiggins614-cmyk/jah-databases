"""Demo program for the Database Splitter Generator Database (database-splitter-generator-singularity-signature).
Run: python3 demo-database-splitter-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 splitters")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 splitters: 46 rich splitters and 54 plain splitters; 0 on a server")
print("The generator reads 3 splitters")

