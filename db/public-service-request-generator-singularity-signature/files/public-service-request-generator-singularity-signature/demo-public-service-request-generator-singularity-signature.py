"""Demo program for the Public Service Request Generator Database (public-service-request-generator-singularity-signature).
Run: python3 demo-public-service-request-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 requests")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 requests: 46 rich requests and 54 plain requests; 0 on a server")
print("The generator reads 3 requests")

