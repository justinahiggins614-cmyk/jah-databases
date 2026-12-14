"""Demo program for the Privacy-Preserving Computation Generator Database (privacy-preserving-computation-generator-singularity-signature).
Run: python3 demo-privacy-preserving-computation-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 computations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 computations: 46 rich computations and 54 plain computations; 0 on a server")
print("The generator reads 3 computations")

