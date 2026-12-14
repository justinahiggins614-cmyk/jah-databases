"""Demo program for the Availability Monitoring Generator Database (availability-monitoring-generator-singularity-signature).
Run: python3 demo-availability-monitoring-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 monitors")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 monitors: 46 rich monitors and 54 plain monitors; 0 on a server")
print("The generator reads 3 monitors")

