"""Demo program for the Log Analysis Generator Database (log-analysis-generator-signature).
Run: python3 demo-log-analysis-generator-signature.py
"""
units = [1644, 1096, 548]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 logs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 logs: 46 rich logs and 54 plain logs; 0 on a server")
print("The generator reads 3 logs")

