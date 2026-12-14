"""Demo program for the Environmental Sensor Fusion Generator Database (environmental-sensor-fusion-generator-singularity-signature).
Run: python3 demo-environmental-sensor-fusion-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 sensors")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 sensors: 46 rich sensors and 54 plain sensors; 0 on a server")
print("The generator reads 3 sensors")

