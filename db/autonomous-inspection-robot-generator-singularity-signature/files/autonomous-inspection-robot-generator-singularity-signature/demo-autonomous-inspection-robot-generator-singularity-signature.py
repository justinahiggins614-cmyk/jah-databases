"""Demo program for the Autonomous Inspection Robot Generator Database (autonomous-inspection-robot-generator-singularity-signature).
Run: python3 demo-autonomous-inspection-robot-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 robots")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 robots: 46 rich robots and 54 plain robots; 0 on a server")
print("The generator reads 3 robots")

