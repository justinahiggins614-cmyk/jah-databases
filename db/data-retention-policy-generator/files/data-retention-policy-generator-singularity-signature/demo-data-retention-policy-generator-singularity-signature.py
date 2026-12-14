"""Demo program for the Data Retention Policy Generator Database (data-retention-policy-generator-singularity-signature).
Run: python3 demo-data-retention-policy-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 policies")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 policies: 46 rich policies and 54 plain policies; 0 on a server")
print("The generator reads 3 policies")

