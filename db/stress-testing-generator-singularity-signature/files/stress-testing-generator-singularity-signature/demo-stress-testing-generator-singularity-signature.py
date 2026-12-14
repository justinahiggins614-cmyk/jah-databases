"""Demo program for the Stress Testing Generator Database (stress-testing-generator-singularity-signature).
Run: python3 demo-stress-testing-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 stresses")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 stresses: 46 rich stresses and 54 plain stresses; 0 on a server")
print("The generator reads 3 stresses")

