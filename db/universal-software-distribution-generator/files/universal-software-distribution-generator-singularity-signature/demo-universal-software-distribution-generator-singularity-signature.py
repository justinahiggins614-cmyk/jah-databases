"""Demo program for the Universal Software Distribution Generator Database (universal-software-distribution-generator-singularity-signature).
Run: python3 demo-universal-software-distribution-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 releases")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 releases: 46 rich releases and 54 plain releases; 0 on a server")
print("The generator reads 3 releases")

