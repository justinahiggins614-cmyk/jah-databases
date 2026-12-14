"""Demo program for the Self-Monitoring Infrastructure Generator Database (self-monitoring-infrastructure-generator-singularity-signature).
Run: python3 demo-self-monitoring-infrastructure-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 monitors")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 monitors: 46 rich monitors and 54 plain monitors; 0 on a server")
print("The generator reads 3 monitors")

