"""Demo program for the Server Configuration Generator Database (server-configuration-generator-signature).
Run: python3 demo-server-configuration-generator-signature.py
"""
units = [1599, 1066, 533]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 profiles")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 profiles: 46 rich profiles and 54 plain profiles; 0 on a server")
print("The generator reads 3 profiles")

