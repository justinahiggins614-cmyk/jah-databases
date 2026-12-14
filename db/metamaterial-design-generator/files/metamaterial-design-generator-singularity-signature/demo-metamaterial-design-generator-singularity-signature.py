"""Demo program for the Metamaterial Design Generator Database (metamaterial-design-generator-singularity-signature).
Run: python3 demo-metamaterial-design-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 metamaterials")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 metamaterials: 46 rich metamaterials and 54 plain metamaterials; 0 on a server")
print("The generator reads 3 metamaterials")

