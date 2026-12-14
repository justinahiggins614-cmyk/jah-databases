"""Demo program for the Self-Healing Infrastructure Generator Database (self-healing-infrastructure-generator-singularity-signature).
Run: python3 demo-self-healing-infrastructure-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 repairs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 repairs: 46 rich repairs and 54 plain repairs; 0 on a server")
print("The generator reads 3 repairs")

