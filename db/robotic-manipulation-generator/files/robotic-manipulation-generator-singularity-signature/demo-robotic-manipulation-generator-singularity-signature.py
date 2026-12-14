"""Demo program for the Robotic Manipulation Generator Database (robotic-manipulation-generator-singularity-signature).
Run: python3 demo-robotic-manipulation-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 grips")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 grips: 46 rich grips and 54 plain grips; 0 on a server")
print("The generator reads 3 grips")

