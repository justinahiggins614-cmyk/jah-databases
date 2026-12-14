"""Demo program for the Universal Technology Generator Database (universal-technology-generator-signature).
Run: python3 demo-universal-technology-generator-signature.py
"""
base = 154.0
effort = 12.0
risk = 0.10
score = base + effort - risk * 100.0
margin = score - 50.0
print('base value:', base)
print('effort units:', effort)
print('risk factor:', risk)
print('plan completeness score:', round(score, 2))
print('margin over threshold:', round(margin, 2))
print('passes threshold:', margin > 0)

