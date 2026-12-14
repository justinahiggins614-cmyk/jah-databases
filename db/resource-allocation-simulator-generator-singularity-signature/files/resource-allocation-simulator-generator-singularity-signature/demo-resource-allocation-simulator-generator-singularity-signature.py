"""Demo program for the Resource Allocation Simulator Generator Database (resource-allocation-simulator-generator-singularity-signature).
Run: python3 demo-resource-allocation-simulator-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 allocations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 allocations: 46 rich allocations and 54 plain allocations; 0 on a server")
print("The generator reads 3 allocations")

