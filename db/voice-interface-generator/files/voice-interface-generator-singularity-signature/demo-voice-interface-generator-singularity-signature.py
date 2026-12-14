"""Demo program for the Voice Interface Generator Database (voice-interface-generator-singularity-signature).
Run: python3 demo-voice-interface-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 commands")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 commands: 46 rich commands and 54 plain commands; 0 on a server")
print("The generator reads 3 commands")

