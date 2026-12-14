"""Demo program for the Space Communications Network Generator Database (space-communications-network-generator-singularity-signature).
Run: python3 demo-space-communications-network-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 links")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 links: 46 rich links and 54 plain links; 0 on a server")
print("The generator reads 3 links")

