"""Demo program for the Secure Data Exchange Generator Database (secure-data-exchange-generator-singularity-signature).
Run: python3 demo-secure-data-exchange-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 exchanges")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 exchanges: 46 rich exchanges and 54 plain exchanges; 0 on a server")
print("The generator reads 3 exchanges")

