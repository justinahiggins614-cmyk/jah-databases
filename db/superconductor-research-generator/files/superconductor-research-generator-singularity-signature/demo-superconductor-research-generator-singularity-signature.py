"""Demo program for the Superconductor Research Generator Database (superconductor-research-generator-singularity-signature).
Run: python3 demo-superconductor-research-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 superconductors")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 superconductors: 46 rich superconductors and 54 plain superconductors; 0 on a server")
print("The generator reads 3 superconductors")

