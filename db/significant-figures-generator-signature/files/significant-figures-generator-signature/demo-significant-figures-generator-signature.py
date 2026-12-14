"""Demo program for the Significant Figures Generator Database (significant-figures-generator-signature).
Run: python3 demo-significant-figures-generator-signature.py
"""
def sigfigs(s):
    s = s.strip()
    if "." in s:
        return len(s.replace(".", "").lstrip("0"))
    return len(s.lstrip("0").rstrip("0"))
print(f"0.00456 has {sigfigs('0.00456')} significant figures")
