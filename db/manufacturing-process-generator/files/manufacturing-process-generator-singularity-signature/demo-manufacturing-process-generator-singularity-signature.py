"""Demo program for the Manufacturing Process Generator Database (manufacturing-process-generator-singularity-signature).
Run: python3 demo-manufacturing-process-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 steps")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 steps: 46 rich steps and 54 plain steps; 0 on a server")
print("The generator reads 3 steps")

