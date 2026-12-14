"""Demo program for the Orbital Assembly Planner Generator Database (orbital-assembly-planner-generator-singularity-signature).
Run: python3 demo-orbital-assembly-planner-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 assemblies")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 assemblies: 46 rich assemblies and 54 plain assemblies; 0 on a server")
print("The generator reads 3 assemblies")

