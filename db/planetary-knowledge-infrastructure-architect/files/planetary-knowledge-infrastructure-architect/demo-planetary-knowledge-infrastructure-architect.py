"""Demo program for the Planetary Knowledge Infrastructure Architect Database (planetary-knowledge-infrastructure-architect).
Run: python3 demo-planetary-knowledge-infrastructure-architect.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
archives = 4
records_per_archive = 100
total_records = archives * records_per_archive
links = 3
average_degree = 2 * links / archives
print("archives:", archives)
print("archives minus one:", archives - 1)
print("records per archive:", records_per_archive)
print("total records:", total_records)
print("links:", links)
print("average degree:", _fmt(average_degree))
