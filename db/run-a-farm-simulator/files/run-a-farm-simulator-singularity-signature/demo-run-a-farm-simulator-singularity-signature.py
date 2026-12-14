"""Demo program for the Run a Farm Simulator Database (run-a-farm-simulator-singularity-signature).
Run: python3 demo-run-a-farm-simulator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 farms")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 farms: 46 rich farms and 54 plain farms; 0 on a server")
print("The generator reads 3 farms")

