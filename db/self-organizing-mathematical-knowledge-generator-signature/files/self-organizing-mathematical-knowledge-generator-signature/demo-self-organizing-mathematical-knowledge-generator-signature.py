"""Demo program for the Self-Organizing Mathematical Knowledge Generator Database (self-organizing-mathematical-knowledge-generator-signature).
Run: python3 demo-self-organizing-mathematical-knowledge-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
concepts = 9
links = 8
clusters = 2
average_degree = 2 * links / concepts
print("concepts:", concepts)
print("concepts minus one:", concepts - 1)
print("links:", links)
print("clusters:", clusters)
print("average degree:", _fmt(average_degree))
