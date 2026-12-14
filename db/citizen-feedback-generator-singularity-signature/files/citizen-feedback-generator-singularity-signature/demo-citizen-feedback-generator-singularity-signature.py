"""Demo program for the Citizen Feedback Generator Database (citizen-feedback-generator-singularity-signature).
Run: python3 demo-citizen-feedback-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 responses")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 responses: 46 rich responses and 54 plain responses; 0 on a server")
print("The generator reads 3 responses")

