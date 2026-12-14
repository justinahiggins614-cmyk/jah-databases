"""Demo program for the Recipe Database Generator Database (recipe-database-generator-singularity-signature).
Run: python3 demo-recipe-database-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 recipes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 recipes: 46 rich recipes and 54 plain recipes; 0 on a server")
print("The generator reads 3 recipes")

