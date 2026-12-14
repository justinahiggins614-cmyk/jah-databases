"""Demo program for the Course Certificate Generator Database (course-certificate-generator-singularity-signature).
Run: python3 demo-course-certificate-generator-singularity-signature.py
"""
units = [1950, 1300, 650]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 certificates")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 certificates: 46 rich certificates and 54 plain certificates; 0 on a server")
print("The generator reads 3 certificates")

