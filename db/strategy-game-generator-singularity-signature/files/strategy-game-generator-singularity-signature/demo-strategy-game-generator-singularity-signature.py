"""Demo program for the Strategy Game Generator Database (strategy-game-generator-singularity-signature).
Run: python3 demo-strategy-game-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 strategies")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 strategies: 46 rich strategies and 54 plain strategies; 0 on a server")
print("The generator reads 3 strategies")

