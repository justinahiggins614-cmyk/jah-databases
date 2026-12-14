"""Demo program for the Scoreboard Generator Database (scoreboard-generator-singularity-signature).
Run: python3 demo-scoreboard-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 scoreboards")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 scoreboards: 46 rich scoreboards and 54 plain scoreboards; 0 on a server")
print("The generator reads 3 scoreboards")

