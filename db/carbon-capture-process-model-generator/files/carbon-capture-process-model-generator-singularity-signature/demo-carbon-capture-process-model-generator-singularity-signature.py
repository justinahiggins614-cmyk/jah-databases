"""Demo program for the Carbon Capture Process Model Generator Database (carbon-capture-process-model-generator-singularity-signature).
Run: python3 demo-carbon-capture-process-model-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 models")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 models: 46 rich models and 54 plain models; 0 on a server")
print("The generator reads 3 models")

