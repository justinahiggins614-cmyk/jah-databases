"""Demo program for the Biomanufacturing Process Model Generator Database (biomanufacturing-process-model-generator-singularity-signature).
Run: python3 demo-biomanufacturing-process-model-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 processes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 processes: 46 rich processes and 54 plain processes; 0 on a server")
print("The generator reads 3 processes")

