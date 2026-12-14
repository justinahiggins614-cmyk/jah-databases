"""Demo program for the Route Optimization Database (route-optimization-singularity-signature).
Run: python3 demo-route-optimization-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 paths")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 paths: 46 rich paths and 54 plain paths; 0 on a server")
print("The generator reads 3 paths")

