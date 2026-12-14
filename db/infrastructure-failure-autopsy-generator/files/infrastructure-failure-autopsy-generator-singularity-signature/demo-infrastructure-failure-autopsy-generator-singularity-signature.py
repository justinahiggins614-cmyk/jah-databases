"""Demo program for the Infrastructure Failure Autopsy Generator Database (infrastructure-failure-autopsy-generator-singularity-signature).
Run: python3 demo-infrastructure-failure-autopsy-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 autopsies")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 autopsies: 46 rich autopsies and 54 plain autopsies; 0 on a server")
print("The generator reads 3 autopsies")

