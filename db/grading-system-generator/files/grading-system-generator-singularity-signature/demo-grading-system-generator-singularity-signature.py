"""Demo program for the Grading System Generator Database (grading-system-generator-singularity-signature).
Run: python3 demo-grading-system-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 grades")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 grades: 46 rich grades and 54 plain grades; 0 on a server")
print("The generator reads 3 grades")

