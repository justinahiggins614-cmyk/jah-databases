"""Demo program for the Simulation-to-Design Generator Database (simulation-to-design-generator-singularity-signature).
Run: python3 demo-simulation-to-design-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 designs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 designs: 46 rich designs and 54 plain designs; 0 on a server")
print("The generator reads 3 designs")

