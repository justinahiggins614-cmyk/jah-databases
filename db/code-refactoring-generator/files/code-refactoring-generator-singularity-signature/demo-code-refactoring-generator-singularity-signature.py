"""Demo program for the Code Refactoring Generator Database (code-refactoring-generator-singularity-signature).
Run: python3 demo-code-refactoring-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 refactors")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 refactors: 46 rich refactors and 54 plain refactors; 0 on a server")
print("The generator reads 3 refactors")

