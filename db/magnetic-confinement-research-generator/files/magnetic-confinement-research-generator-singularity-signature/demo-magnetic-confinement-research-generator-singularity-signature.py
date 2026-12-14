"""Demo program for the Magnetic Confinement Research Generator Database (magnetic-confinement-research-generator-singularity-signature).
Run: python3 demo-magnetic-confinement-research-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 confinements")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 confinements: 46 rich confinements and 54 plain confinements; 0 on a server")
print("The generator reads 3 confinements")

