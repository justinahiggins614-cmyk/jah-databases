"""Demo program for the Children's Drawing Challenge Generator Database (children-s-drawing-challenge-generator-singularity-signature).
Run: python3 demo-children-s-drawing-challenge-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 challenges")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 challenges: 46 rich challenges and 54 plain challenges; 0 on a server")
print("The generator reads 3 challenges")

