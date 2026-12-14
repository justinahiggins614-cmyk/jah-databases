"""Demo program for the Matrix Multiplication Generator Database (matrix-multiplication-generator-signature).
Run: python3 demo-matrix-multiplication-generator-signature.py
"""
def _fmt(n, v):
    try:
        from fractions import Fraction as _F
        def _f(x):
            x = _F(x)
            return str(x.numerator) if x.denominator == 1 else str(x.numerator) + "/" + str(x.denominator)
    except Exception:
        def _f(x):
            return str(x)
    if isinstance(v, list) and v and isinstance(v[0], list):
        return n + " is [" + ", ".join("[" + ", ".join(_f(x) for x in r) + "]" for r in v) + "]"
    if isinstance(v, list):
        return n + " is [" + ", ".join(_f(x) for x in v) + "]"
    if isinstance(v, tuple):
        return n + " is (" + ", ".join(_f(x) for x in v) + ")"
    try:
        return n + " is " + _f(v)
    except Exception:
        return n + " is " + str(v)
mats = 2
print(_fmt("mats", mats))
print(f"The generator reads {mats} matrices")
