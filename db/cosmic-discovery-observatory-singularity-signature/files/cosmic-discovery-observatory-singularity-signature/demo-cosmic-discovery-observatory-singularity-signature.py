"""Demo program for the Cosmic Discovery Observatory Database (cosmic-discovery-observatory-singularity-signature).
Run: python3 demo-cosmic-discovery-observatory-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 discoveries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 discoveries: 46 rich discoveries and 54 plain discoveries; 0 on a server")
print("The generator reads 3 discoveries")

