"""Demo program for the Insurance Mathematics Calculator Database (insurance-mathematics-calculator-signature).
Run: python3 demo-insurance-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# insurance-mathematics-calculator-signature record 1: What An Insurance Mathematics Calculator Is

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
    policies = inp.get("policies")
    if not _is_whole(policies) or policies < 100 or policies > 1000000:
        return {"error": "The policies must be a whole number from one hundred to one million."}
    claims = inp.get("claims")
    if not _is_whole(claims) or claims < 0 or claims > 100000:
        return {"error": "The claims must be a whole number from zero to one hundred thousand."}
    premium = inp.get("premium")
    if not _is_num(premium) or premium < 100 or premium > 10000:
        return {"error": "The premium must be a number from one hundred to ten thousand."}
    if claims > policies:
        return {"error": "The claims must not exceed the policies."}
    cr = _r5(claims / policies)
    cp = _r5(cr * 100)
    tp = _r5(policies * premium)
    ec = _r5(policies * cr)
    return {"policies": int(policies), "claims": int(claims), "premium": premium, "claim_rate": cr, "claim_pct": cp, "total_premium": tp, "expected_claims": ec}
def _inputs_phrase(inp):
    return f"a book of {_fmt(inp.get('policies'))} policies with {_fmt(inp.get('claims'))} claims and a premium of {_fmt(inp.get('premium'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The claim rate is {_fmt(inp.get('claims'))} over {_fmt(inp.get('policies'))}, which is {_fmt(res['claim_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The claim rate is {_fmt(inp.get('claims'))} over {_fmt(inp.get('policies'))}, which is {_fmt(res['claim_rate'])}." , f"The claim percent is the claim rate times one hundred, which is {_fmt(res['claim_pct'])}." , f"The expected claims are {_fmt(inp.get('policies'))} times {_fmt(res['claim_rate'])}, which is {_fmt(res['expected_claims'])}." ]
def alt_line(inp, res):
    return f"Check the expected claims the other way: the policies times the claim rate are {_fmt(_r5(res['policies'] * res['claim_rate']))}, which is the expected claims." 
def alt_agrees(inp, res):
    return abs(res["expected_claims"] - res["policies"] * res["claim_rate"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"claim rate {_fmt(res['claim_rate'])}", f"claim percent {_fmt(res['claim_pct'])}", f"total premium {_fmt(res['total_premium'])}", f"expected claims {_fmt(res['expected_claims'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(100, 1000001)
        c = rng.randrange(0, min(p, 100000) + 1)
        if c / p > 0.05:
            over += 1
    return f'100 seeded books: {over} with a claim rate over five percent and {100 - over} at or under five percent.'

inputs = {'policies': 10000, 'claims': 400, 'premium': 1200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

