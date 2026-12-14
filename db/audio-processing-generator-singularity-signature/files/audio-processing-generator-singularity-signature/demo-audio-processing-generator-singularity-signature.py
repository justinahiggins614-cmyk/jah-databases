"""Demo program for the Audio Processing Generator Database (audio-processing-generator-singularity-signature).
Run: python3 demo-audio-processing-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 tracks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 tracks: 46 rich tracks and 54 plain tracks; 0 on a server")
print("The generator reads 3 tracks")

