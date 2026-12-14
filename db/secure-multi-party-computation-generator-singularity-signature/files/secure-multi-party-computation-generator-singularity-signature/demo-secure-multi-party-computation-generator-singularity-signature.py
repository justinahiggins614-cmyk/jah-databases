"""Demo program for the Secure Multi-Party Computation Generator Database (secure-multi-party-computation-generator-singularity-signature).
Run: python3 demo-secure-multi-party-computation-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 parties")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 parties: 46 rich parties and 54 plain parties; 0 on a server")
print("The generator reads 3 parties")

