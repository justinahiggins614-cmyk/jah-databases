"""Demo program for the Nanomanufacturing Workflow Generator Database (nanomanufacturing-workflow-generator-singularity-signature).
Run: python3 demo-nanomanufacturing-workflow-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 workflows")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 workflows: 46 rich workflows and 54 plain workflows; 0 on a server")
print("The generator reads 3 workflows")

