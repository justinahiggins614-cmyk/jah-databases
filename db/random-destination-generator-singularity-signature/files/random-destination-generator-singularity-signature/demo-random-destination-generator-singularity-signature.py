"""Demo program for the Random Destination Generator Database (random-destination-generator-singularity-signature).
Run: python3 demo-random-destination-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 destinations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 destinations: 46 rich destinations and 54 plain destinations; 0 on a server")
print("The generator reads 3 destinations")

