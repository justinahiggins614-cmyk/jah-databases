"""Demo program for the Comic Strip Generator Database (comic-strip-generator-singularity-signature).
Run: python3 demo-comic-strip-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 strips")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 strips: 46 rich strips and 54 plain strips; 0 on a server")
print("The generator reads 3 strips")

