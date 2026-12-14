"""Demo program for the Backup Verification Generator Database (backup-verification-generator-singularity-signature).
Run: python3 demo-backup-verification-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 backups")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 backups: 46 rich backups and 54 plain backups; 0 on a server")
print("The generator reads 3 backups")

