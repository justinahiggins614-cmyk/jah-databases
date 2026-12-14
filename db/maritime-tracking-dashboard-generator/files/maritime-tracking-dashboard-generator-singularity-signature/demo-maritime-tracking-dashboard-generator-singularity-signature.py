"""Demo program for the Maritime Tracking Dashboard Generator Database (maritime-tracking-dashboard-generator-singularity-signature).
Run: python3 demo-maritime-tracking-dashboard-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 vessels")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 vessels: 46 rich vessels and 54 plain vessels; 0 on a server")
print("The generator reads 3 vessels")

