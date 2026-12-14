"""Demo program for the Universal Mathematical Verification Calculator Database (universal-mathematical-verification-calculator-signature).
Run: python3 demo-universal-mathematical-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-mathematical-verification-calculator-signature record 1: What A Universal Mathematical Verification Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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

def calc_compute(inp):
    theorems = inp.get("theorems")
    if not _is_whole(theorems) or theorems < 1 or theorems > 10000:
        return {"error": "The theorems must be a whole number from one to ten thousand."}
    theorems = int(theorems)
    proof_steps = inp.get("proof_steps")
    if not _is_whole(proof_steps) or proof_steps < 1 or proof_steps > 100000:
        return {"error": "The proof steps must be a whole number from one to one hundred thousand."}
    proof_steps = int(proof_steps)
    verified_pct = inp.get("verified_pct")
    if not _is_num(verified_pct) or verified_pct < 0 or verified_pct > 100:
        return {"error": "The verified share must be a number from zero to one hundred."}
    total_steps = _r5(theorems * proof_steps)
    verified = _r5(total_steps * verified_pct / 100)
    unverified = _r5(total_steps - verified)
    verified_per_theorem = _r5(verified / theorems)
    return {"theorems": theorems, "proof_steps": proof_steps, "verified_pct": verified_pct, "total_steps": total_steps, "verified": verified, "unverified": unverified, "verified_per_theorem": verified_per_theorem}
def _inputs_phrase(inp):
    return f"a universal mathematical verification calculator of {_fmt(inp.get('theorems'))} theorems, {_fmt(inp.get('proof_steps'))} steps, and {_fmt(inp.get('verified_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total steps are {_fmt(inp.get('theorems'))} times {_fmt(inp.get('proof_steps'))}, which is {_fmt(res['total_steps'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total steps are {_fmt(inp.get('theorems'))} times {_fmt(inp.get('proof_steps'))}, which is {_fmt(res['total_steps'])}." , f"The verified steps are {_fmt(res['total_steps'])} times {_fmt(inp.get('verified_pct'))} over one hundred, which is {_fmt(res['verified'])}." , f"The unverified steps are {_fmt(res['total_steps'])} minus {_fmt(res['verified'])}, which is {_fmt(res['unverified'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the verified plus the unverified is {_fmt(_r5(res['verified'] + res['unverified']))}, which is the total steps." 
def alt_agrees(inp, res):
    return abs(res["verified"] + res["unverified"] - res["total_steps"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total steps {_fmt(res['total_steps'])}", f"verified steps {_fmt(res['verified'])}", f"unverified steps {_fmt(res['unverified'])}", f"verified steps per theorem {_fmt(res['verified_per_theorem'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        theorems = rng.randrange(1, 10001)
        proof_steps = rng.randrange(1, 100001)
        verified_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"theorems": theorems, "proof_steps": proof_steps, "verified_pct": verified_pct})
        if "error" not in res and res["total_steps"] > 1000.0:
            over += 1
    return f'100 seeded universal mathematical verification calculators: {over} with total steps over 1000 and {100 - over} at or under it.'

inputs = {'theorems': 10, 'proof_steps': 100, 'verified_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

