"""Demo program for the Chain-of-Custody Record Calculator Database (chain-of-custody-record-calculator-signature).
Run: python3 demo-chain-of-custody-record-calculator-signature.py
The calculator computes from the numbers given.
"""
# chain-of-custody-record-calculator-signature record 1: What A Chain-of-Custody Record Calculator Is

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
    _v = inp.get("total_transfers")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The total transfers must be a whole number from zero to one million."}
    total_transfers = int(_v)
    _v = inp.get("documented")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The documented transfers must be a whole number from zero to one million."}
    documented = int(_v)
    if documented > total_transfers:
        return {"error": "The documented transfers cannot be more than the total transfers."}
    undocumented = total_transfers - documented
    documented_pct = _r5(_div0(documented, total_transfers) * 100)
    undocumented_pct = 100 - documented_pct
    completeness_ratio = _r5(_div0(documented, total_transfers))
    return {"total_transfers": total_transfers, "documented": documented, "undocumented": undocumented, "documented_pct": documented_pct, "undocumented_pct": undocumented_pct, "completeness_ratio": completeness_ratio}

def _inputs_phrase(inp):
    return f"total transfers {_fmt(inp.get("total_transfers"))}, documented transfers {_fmt(inp.get("documented"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    total_transfers = inp.get("total_transfers")
    documented = inp.get("documented")
    return f"The documented percent is the documented transfers over the total transfers, times a hundred, which is {_fmt(res['documented_pct'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    total_transfers = inp.get("total_transfers")
    documented = inp.get("documented")
    return [f"The undocumented transfers are {_fmt(total_transfers)} minus {_fmt(documented)}, which is {_fmt(res['undocumented'])}.", f"The documented percent is {_fmt(documented)} over {_fmt(total_transfers)} times a hundred, which is {_fmt(res['documented_pct'])}.", f"The undocumented percent is a hundred minus {_fmt(res['documented_pct'])}, which is {_fmt(res['undocumented_pct'])}."]

def alt_line(inp, res):
    total_transfers = inp.get("total_transfers")
    documented = inp.get("documented")
    undocumented = res["undocumented"]
    documented_pct = res["documented_pct"]
    undocumented_pct = res["undocumented_pct"]
    completeness_ratio = res["completeness_ratio"]
    return f"Add the documented and undocumented transfers: they give {_fmt(documented + res['undocumented'])}, the total transfers."

def alt_agrees(inp, res):
    total_transfers = inp.get("total_transfers")
    documented = inp.get("documented")
    undocumented = res["undocumented"]
    documented_pct = res["documented_pct"]
    undocumented_pct = res["undocumented_pct"]
    completeness_ratio = res["completeness_ratio"]
    return documented + undocumented == total_transfers

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"undocumented transfers {_fmt(res['undocumented'])}", f"documented percent {_fmt(res['documented_pct'])}", f"undocumented percent {_fmt(res['undocumented_pct'])}", f"completeness ratio {_fmt(res['completeness_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total_transfers = rng.randrange(0, 1000001)
        documented = rng.randrange(0, 1000001)
        if documented > total_transfers: documented = total_transfers
        _r = calc_compute({"total_transfers": total_transfers, "documented": documented})
        if "error" in _r:
            continue
        if _r["documented_pct"] > 90:
            over += 1
    return f"100 seeded chain-of-custody record calculators: {over} with more than ninety and {100 - over} at or under it."

inputs = {'total_transfers': 20, 'documented': 18}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

