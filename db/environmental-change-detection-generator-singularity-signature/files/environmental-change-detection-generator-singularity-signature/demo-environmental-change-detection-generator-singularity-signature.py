"""Demo program for the Environmental Change Detection Generator Database (environmental-change-detection-generator-singularity-signature).
Run: python3 demo-environmental-change-detection-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 detections")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 detections: 46 rich detections and 54 plain detections; 0 on a server")
print("The generator reads 3 detections")

