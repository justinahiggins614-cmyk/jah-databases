"""Demo program for the Energy Storage Model Generator Database (energy-storage-model-generator-singularity-signature).
Run: python3 demo-energy-storage-model-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 banks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 banks: 46 rich banks and 54 plain banks; 0 on a server")
print("The generator reads 3 banks")

