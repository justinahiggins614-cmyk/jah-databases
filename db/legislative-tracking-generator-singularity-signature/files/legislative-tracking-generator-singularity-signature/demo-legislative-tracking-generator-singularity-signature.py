"""Demo program for the Legislative Tracking Generator Database (legislative-tracking-generator-singularity-signature).
Run: python3 demo-legislative-tracking-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 bills")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 bills: 46 rich bills and 54 plain bills; 0 on a server")
print("The generator reads 3 bills")

