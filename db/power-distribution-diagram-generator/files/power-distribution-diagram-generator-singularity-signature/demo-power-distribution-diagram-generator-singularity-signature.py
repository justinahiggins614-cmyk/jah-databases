"""Demo program for the Power Distribution Diagram Generator Database (power-distribution-diagram-generator-singularity-signature).
Run: python3 demo-power-distribution-diagram-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 circuits")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 circuits: 46 rich circuits and 54 plain circuits; 0 on a server")
print("The generator reads 3 circuits")

