"""Demo program for the Food Around the World Challenge Generator Database (food-around-the-world-challenge-generator-singularity-signature).
Run: python3 demo-food-around-the-world-challenge-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 challenges")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 challenges: 46 rich challenges and 54 plain challenges; 0 on a server")
print("The generator reads 3 challenges")

