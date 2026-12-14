"""Demo program for the Dance Challenge Generator Database (dance-challenge-generator-singularity-signature).
Run: python3 demo-dance-challenge-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 challenges")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 challenges: 46 rich challenges and 54 plain challenges; 0 on a server")
print("The generator reads 3 challenges")

