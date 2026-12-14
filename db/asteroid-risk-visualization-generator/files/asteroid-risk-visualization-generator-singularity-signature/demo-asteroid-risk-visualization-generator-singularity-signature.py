"""Demo program for the Asteroid Risk Visualization Generator Database (asteroid-risk-visualization-generator-singularity-signature).
Run: python3 demo-asteroid-risk-visualization-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 asteroids")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 asteroids: 46 rich asteroids and 54 plain asteroids; 0 on a server")
print("The generator reads 3 asteroids")

