"""Demo program for the Survival Scenario Game Generator Database (survival-scenario-game-generator-singularity-signature).
Run: python3 demo-survival-scenario-game-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 scenarios")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 scenarios: 46 rich scenarios and 54 plain scenarios; 0 on a server")
print("The generator reads 3 scenarios")

