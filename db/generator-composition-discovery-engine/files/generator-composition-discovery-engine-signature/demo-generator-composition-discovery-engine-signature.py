"""Demo program for the Generator Composition Discovery Engine Database (generator-composition-discovery-engine-signature).
Run: python3 demo-generator-composition-discovery-engine-signature.py
"""
candidates = 7
compositions_per_candidate = 6
total_compositions = candidates * compositions_per_candidate
discoveries_per_composition = 2
total_discoveries = total_compositions * discoveries_per_composition
patterns_per_discovery = 2
total_patterns = total_discoveries * patterns_per_discovery
print("candidates:", candidates)
print("compositions per candidate:", compositions_per_candidate)
print("total compositions:", total_compositions)
print("discoveries per composition:", discoveries_per_composition)
print("total discoveries:", total_discoveries)
print("patterns per discovery:", patterns_per_discovery)
print("total patterns:", total_patterns)
