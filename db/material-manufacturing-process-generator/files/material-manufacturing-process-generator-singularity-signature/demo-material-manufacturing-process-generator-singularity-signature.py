"""Demo program for the Material Manufacturing Process Generator Database (material-manufacturing-process-generator-singularity-signature).
Run: python3 demo-material-manufacturing-process-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 processes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 processes: 46 rich processes and 54 plain processes; 0 on a server")
print("The generator reads 3 processes")

