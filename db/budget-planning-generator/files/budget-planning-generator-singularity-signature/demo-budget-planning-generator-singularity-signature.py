"""Demo program for the Budget Planning Generator Database (budget-planning-generator-singularity-signature).
Run: python3 demo-budget-planning-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 budgets")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 budgets: 46 rich budgets and 54 plain budgets; 0 on a server")
print("The generator reads 3 budgets")

