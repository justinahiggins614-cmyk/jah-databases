"""Demo program for the Report Generator Database (report-generator-singularity-signature).
Run: python3 demo-report-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 sections")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 sections: 46 rich sections and 54 plain sections; 0 on a server")
print("The generator reads 3 sections")

