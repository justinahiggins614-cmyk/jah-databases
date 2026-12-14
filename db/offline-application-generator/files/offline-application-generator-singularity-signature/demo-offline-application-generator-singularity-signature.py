"""Demo program for the Offline Application Generator Database (offline-application-generator-singularity-signature).
Run: python3 demo-offline-application-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 applications")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 applications: 46 rich applications and 54 plain applications; 0 on a server")
print("The generator reads 3 applications")

