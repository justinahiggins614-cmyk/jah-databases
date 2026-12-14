"""Demo program for the Eye Tracking Interface Generator Database (eye-tracking-interface-generator-singularity-signature).
Run: python3 demo-eye-tracking-interface-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 gazes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 gazes: 46 rich gazes and 54 plain gazes; 0 on a server")
print("The generator reads 3 gazes")

