"""Demo program for the Digital Evidence Hash Verification Calculator Database (digital-evidence-hash-verification-calculator-signature).
Run: python3 demo-digital-evidence-hash-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# digital-evidence-hash-verification-calculator-signature record 1: What A Digital Evidence Hash Verification Calculator Is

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

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("total_files")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The total files must be a whole number from zero to one million."}
    total_files = int(_v)
    _v = inp.get("verified")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The verified files must be a whole number from zero to one million."}
    verified = int(_v)
    _v = inp.get("mismatched")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The mismatched files must be a whole number from zero to one million."}
    mismatched = int(_v)
    if verified + mismatched > total_files:
        return {"error": "The verified and mismatched files cannot be more than the total files."}
    unverified = total_files - verified - mismatched
    verified_pct = _r5(_div0(verified, total_files) * 100)
    mismatch_pct = _r5(_div0(mismatched, total_files) * 100)
    check_rate = _r5(_div0(verified + mismatched, total_files) * 100)
    return {"total_files": total_files, "verified": verified, "mismatched": mismatched, "unverified": unverified, "verified_pct": verified_pct, "mismatch_pct": mismatch_pct, "check_rate": check_rate}

def _inputs_phrase(inp):
    return f"total files {_fmt(inp.get("total_files"))}, verified files {_fmt(inp.get("verified"))}, mismatched files {_fmt(inp.get("mismatched"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    total_files = inp.get("total_files")
    verified = inp.get("verified")
    mismatched = inp.get("mismatched")
    return f"The verified percent is the verified files over the total files, times a hundred, which is {_fmt(res['verified_pct'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    total_files = inp.get("total_files")
    verified = inp.get("verified")
    mismatched = inp.get("mismatched")
    return [f"The unverified files are {_fmt(total_files)} minus {_fmt(verified)} minus {_fmt(mismatched)}, which is {_fmt(res['unverified'])}.", f"The verified percent is {_fmt(verified)} over {_fmt(total_files)} times a hundred, which is {_fmt(res['verified_pct'])}.", f"The check rate is {_fmt(verified)} plus {_fmt(mismatched)} over {_fmt(total_files)} times a hundred, which is {_fmt(res['check_rate'])}."]

def alt_line(inp, res):
    total_files = inp.get("total_files")
    verified = inp.get("verified")
    mismatched = inp.get("mismatched")
    unverified = res["unverified"]
    verified_pct = res["verified_pct"]
    mismatch_pct = res["mismatch_pct"]
    check_rate = res["check_rate"]
    return f"Add the verified, mismatched, and unverified files: they give {_fmt(verified + mismatched + res['unverified'])}, the total files."

def alt_agrees(inp, res):
    total_files = inp.get("total_files")
    verified = inp.get("verified")
    mismatched = inp.get("mismatched")
    unverified = res["unverified"]
    verified_pct = res["verified_pct"]
    mismatch_pct = res["mismatch_pct"]
    check_rate = res["check_rate"]
    return verified + mismatched + unverified == total_files

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"unverified files {_fmt(res['unverified'])}", f"verified percent {_fmt(res['verified_pct'])}", f"mismatch percent {_fmt(res['mismatch_pct'])}", f"check rate {_fmt(res['check_rate'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total_files = rng.randrange(0, 1000001)
        verified = rng.randrange(0, 1000001)
        mismatched = rng.randrange(0, 1000001)
        if verified + mismatched > total_files: mismatched = total_files - verified
        _r = calc_compute({"total_files": total_files, "verified": verified, "mismatched": mismatched})
        if "error" in _r:
            continue
        if _r["verified_pct"] > 90:
            over += 1
    return f"100 seeded digital evidence hash verification calculators: {over} with more than ninety and {100 - over} at or under it."

inputs = {'total_files': 100, 'verified': 90, 'mismatched': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

