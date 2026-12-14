"""Demo program for the Cross Device Testing Generator Database (cross-device-testing-generator-singularity-signature).
Run: python3 demo-cross-device-testing-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 devices")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 devices: 46 rich devices and 54 plain devices; 0 on a server")
print("The generator reads 3 devices")

