"""Demo program for the Mathematical Proof Archive Calculator Database (mathematical-proof-archive-calculator-signature).
Run: python3 demo-mathematical-proof-archive-calculator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-proof-archive-calculator-signature record 1: What A Mathematical Proof Archive Calculator Is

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
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def calc_compute(inp):
    proofs = inp.get("proofs")
    theorems = inp.get("theorems")
    lemmas = inp.get("lemmas")
    verified = inp.get("verified")
    pages = inp.get("pages")
    if not _is_whole(proofs) or proofs < 0:
        return {"error": "The proofs must be a whole number that is not negative."}
    if not _is_whole(theorems) or theorems < 0:
        return {"error": "The theorems must be a whole number that is not negative."}
    if not _is_whole(lemmas) or lemmas < 0:
        return {"error": "The lemmas must be a whole number that is not negative."}
    if not _is_whole(verified) or verified < 0:
        return {"error": "The verified proofs must be a whole number that is not negative."}
    if not _is_whole(pages) or pages < 0:
        return {"error": "The pages must be a whole number that is not negative."}
    if verified > proofs:
        return {"error": "The verified proofs cannot be more than the proofs."}
    proofs = int(proofs)
    return {"proofs": proofs, "theorems": int(theorems), "lemmas": int(lemmas),
            "verified": int(verified), "pages": int(pages),
            "lemmas_per_proof": _r5(lemmas / proofs) if proofs > 0 else 0,
            "verification_rate": _r5(verified / proofs) if proofs > 0 else 0,
            "theorems_per_proof": _r5(theorems / proofs) if proofs > 0 else 0,
            "pages_per_proof": _r5(pages / proofs) if proofs > 0 else 0,
            "unverified_proofs": proofs - int(verified),
            "archive_density": _r5((proofs + theorems + lemmas) / pages) if pages > 0 else 0}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('proofs'))} proofs with {_fmt(inp.get('verified'))} verified")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('verified'))} verified over {_fmt(inp.get('proofs'))} proofs "
            f"give a verification rate of {_fmt(res['verification_rate'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The lemmas per proof are {_fmt(inp.get('lemmas'))} lemmas over {_fmt(inp.get('proofs'))} proofs, which is {_fmt(res['lemmas_per_proof'])}.",
            f"The verification rate is {_fmt(inp.get('verified'))} verified over {_fmt(inp.get('proofs'))} proofs, which is {_fmt(res['verification_rate'])}.",
            f"The unverified proofs are {_fmt(inp.get('proofs'))} proofs minus {_fmt(inp.get('verified'))} verified, which is {_fmt(res['unverified_proofs'])}."]

def alt_line(inp, res):
    return (f"Count the archive again: {_fmt(inp.get('proofs'))} proofs plus {_fmt(inp.get('theorems'))} theorems plus "
            f"{_fmt(inp.get('lemmas'))} lemmas over {_fmt(inp.get('pages'))} pages give the same density of {_fmt(res['archive_density'])}.")

def alt_agrees(inp, res):
    proofs = int(inp.get("proofs"))
    pages = int(inp.get("pages"))
    if pages == 0:
        return res["archive_density"] == 0
    return _r5((proofs + int(inp.get("theorems")) + int(inp.get("lemmas"))) / pages) == res["archive_density"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"lemmas per proof {_fmt(res['lemmas_per_proof'])}",
            f"verification rate {_fmt(res['verification_rate'])}",
            f"theorems per proof {_fmt(res['theorems_per_proof'])}",
            f"pages per proof {_fmt(res['pages_per_proof'])}",
            f"unverified proofs {_fmt(res['unverified_proofs'])}",
            f"archive density {_fmt(res['archive_density'])}"]

def seeded_hundred():
    rng = random.Random(719)
    over = 0
    for _ in range(100):
        proofs = rng.randrange(1, 101)
        verified = rng.randrange(0, proofs + 1)
        if verified / proofs >= 0.8:
            over += 1
    return f"100 seeded archives: {over} with a verification rate of four fifths or more and {100 - over} below it."

inputs = {'proofs': 40, 'theorems': 24, 'lemmas': 120, 'verified': 32, 'pages': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

