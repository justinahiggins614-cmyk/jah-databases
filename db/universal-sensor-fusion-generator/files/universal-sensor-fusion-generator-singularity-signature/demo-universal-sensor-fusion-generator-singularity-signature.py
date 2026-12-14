"""Demo program for the Universal Sensor Fusion Generator Database (universal-sensor-fusion-generator-singularity-signature).
Run: python3 demo-universal-sensor-fusion-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 readings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 readings: 46 rich readings and 54 plain readings; 0 on a server")
print("The generator reads 3 readings")

