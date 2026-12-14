"""Demo program for the Reproducible Calculation Generator Database (reproducible-calculation-generator-singularity-signature).
Run: python3 demo-reproducible-calculation-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 calculations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 calculations: 46 rich calculations and 54 plain calculations; 0 on a server")
print("The generator reads 3 calculations")

