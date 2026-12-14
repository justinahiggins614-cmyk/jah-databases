"""Demo program for the Universal Knowledge Preservation Engine Database (universal-knowledge-preservation-engine-signature).
Run: python3 demo-universal-knowledge-preservation-engine-signature.py
"""
archives = 27
volumes_per_archive = 10
copies_per_volume = 2
total_volumes = archives * volumes_per_archive
total_copies = total_volumes * copies_per_volume
print("archives:", archives)
print("volumes per archive:", volumes_per_archive)
print("total volumes:", total_volumes)
print("copies per volume:", copies_per_volume)
print("total copies:", total_copies)
