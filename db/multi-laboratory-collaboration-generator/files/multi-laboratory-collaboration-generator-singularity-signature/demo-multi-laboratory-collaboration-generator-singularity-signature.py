"""Demo program for the Multi-Laboratory Collaboration Generator Database (multi-laboratory-collaboration-generator-singularity-signature).
Run: python3 demo-multi-laboratory-collaboration-generator-singularity-signature.py
"""
units = [717, 478, 239]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 collaborations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 collaborations: 46 rich collaborations and 54 plain collaborations; 0 on a server")
print("The generator reads 3 collaborations")

