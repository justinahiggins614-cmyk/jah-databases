"""Demo program for the Delay-Tolerant Network Generator Database (delay-tolerant-network-generator-singularity-signature).
Run: python3 demo-delay-tolerant-network-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 bundles")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 bundles: 46 rich bundles and 54 plain bundles; 0 on a server")
print("The generator reads 3 bundles")

