"""Demo program for the Universal Technology Synthesis Engine Database (universal-technology-synthesis-engine-signature).
Run: python3 demo-universal-technology-synthesis-engine-signature.py
"""
techniques = 3
sciences = 6
combinations = techniques * sciences
rejected = 0
candidates = combinations - rejected
pending = 0
deployed = candidates - pending
print("techniques:", techniques)
print("sciences:", sciences)
print("combinations:", combinations)
print("rejected:", rejected)
print("candidates:", candidates)
print("pending:", pending)
print("deployed:", deployed)
