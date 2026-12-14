"""Demo program for the Custom Tournament Generator Database (custom-tournament-generator-singularity-signature).
Run: python3 demo-custom-tournament-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 tournaments")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 tournaments: 46 rich tournaments and 54 plain tournaments; 0 on a server")
print("The generator reads 3 tournaments")

