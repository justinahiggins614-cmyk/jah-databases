"""Demo program for the Software Plugin Generator Database (software-plugin-generator-singularity-signature).
Run: python3 demo-software-plugin-generator-singularity-signature.py
"""
units = [366, 244, 122]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 plugins")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 plugins: 46 rich plugins and 54 plain plugins; 0 on a server")
print("The generator reads 3 plugins")

