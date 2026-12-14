"""Demo program for the Resilient Communications Planning Generator Database (resilient-communications-planning-generator-singularity-signature).
Run: python3 demo-resilient-communications-planning-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 plans")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 plans: 46 rich plans and 54 plain plans; 0 on a server")
print("The generator reads 3 plans")

