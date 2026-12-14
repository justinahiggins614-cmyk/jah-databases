"""Demo program for the Information Entropy Calculator Database (information-entropy-calculator-signature).
Run: python3 demo-information-entropy-calculator-signature.py
The calculator computes from the numbers given.
"""
# information-entropy-calculator-signature record 1: What An Information Entropy Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)

def _binent(p1):
    # Binary entropy in bits of a chance p1 (and its complement).
    t = 0.0
    for p in (p1, 1.0 - p1):
        if p > 0:
            t -= p * math.log2(p)
    return t

def _entropy_list(ps, base):
    tot = 0.0
    lb = math.log(base)
    for p in ps:
        if p > 0:
            tot -= p * math.log(p) / lb
    return tot

def _runs_of(text):
    # Count maximal runs of identical characters, by code point.
    chars = list(text)
    if not chars:
        return 0
    runs = 1
    for i in range(1, len(chars)):
        if chars[i] != chars[i - 1]:
            runs += 1
    return runs

def calc_compute(inp):
    ps = inp.get("probabilities")
    base = inp.get("base")
    if not isinstance(ps, list) or len(ps) < 1:
        return {"error": "The probabilities must be a list of at least one number."}
    for v in ps:
        if not _is_num(v) or v < 0 or v > 1:
            return {"error": "Each probability must be a number from zero to one."}
    if abs(sum(ps) - 1.0) > 1e-9:
        return {"error": "The probabilities must add to one."}
    if not _is_num(base) or base <= 1:
        return {"error": "The base must be a number larger than one."}
    ent = _entropy_list(ps, base)
    max_ent = math.log(len(ps)) / math.log(base) if len(ps) > 1 else 0.0
    norm = 0.0 if max_ent == 0 else ent / max_ent
    return {"probabilities": list(ps), "base": base, "n": len(ps),
            "entropy": _r5(ent), "max_entropy": _r5(max_ent),
            "normalized": _r5(norm)}

def _ps_str(ps):
    return ", ".join(_fmt(v) for v in ps)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Entropy of {_ps_str(inp.get('probabilities'))} in base "
            f"{_fmt(inp.get('base'))} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The entropy is minus the sum over the outcomes of the probability "
            "times the logarithm of the probability, in the stated base.")

def reject_line(inp, res):
    return f"The probabilities {_fmt(inp.get('probabilities'))} are rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: [0.5, 0.5] in base 2.
    return ["Each outcome has probability a half.",
            "The logarithm of a half in base two is minus one.",
            "Minus a half times minus one is a half, and there are two outcomes, so the entropy is 1.",
            "Two outcomes can hold at most 1 bit, so the normalized entropy is 1."]

def alt_line(inp, res):
    return "Check by the maximum: two equally likely outcomes hold exactly 1 bit."

def alt_agrees(inp, res):
    return abs(res["entropy"] - 1) < 1e-9 and abs(res["max_entropy"] - 1) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"entropy {_fmt(res['entropy'])}", f"maximum entropy {_fmt(res['max_entropy'])}",
            f"normalized entropy {_fmt(res['normalized'])}", f"outcomes {res['n']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100)
        ps = [a / 100.0, (100 - a) / 100.0]
        res = calc_compute({"probabilities": ps, "base": 2})
        if "error" not in res and res["entropy"] > 0.9:
            over += 1
    return f"100 seeded distributions: {over} hold more than 0.9 bits and {100 - over} hold 0.9 bits or less."

inputs = {'probabilities': [0.5, 0.5], 'base': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

