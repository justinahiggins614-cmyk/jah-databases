"""Demo program for the Daily Leaderboard Generator Database (daily-leaderboard-generator-singularity-signature).
Run: python3 demo-daily-leaderboard-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 leaderboards")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 leaderboards: 46 rich leaderboards and 54 plain leaderboards; 0 on a server")
print("The generator reads 3 leaderboards")

