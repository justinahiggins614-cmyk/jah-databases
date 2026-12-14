"""Demo program for the Media Metadata Generator Database (media-metadata-generator-singularity-signature).
Run: python3 demo-media-metadata-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 tags")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 tags: 46 rich tags and 54 plain tags; 0 on a server")
print("The generator reads 3 tags")

