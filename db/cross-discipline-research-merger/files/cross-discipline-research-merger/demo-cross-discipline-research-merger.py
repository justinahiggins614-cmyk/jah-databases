"""Demo program for the Cross-Discipline Research Merger Database (cross-discipline-research-merger).
Run: python3 demo-cross-discipline-research-merger.py
"""
disciplines_a = 2
disciplines_b = 3
cross_pairs = disciplines_a * disciplines_b
merged_concepts = cross_pairs + disciplines_a + disciplines_b
rejected = 0
accepted = merged_concepts - rejected
print("disciplines A:", disciplines_a)
print("disciplines B:", disciplines_b)
print("cross pairs:", cross_pairs)
print("merged concepts:", merged_concepts)
print("rejected:", rejected)
print("accepted:", accepted)
