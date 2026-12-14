"""Demo program for the AI Verification Calculator Database (ai-verification-calculator-signature).
Run: python3 demo-ai-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-verification-calculator-signature record 1: What A AI Verification Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    claims = inp.get("claims")
    if not _is_whole(claims) or claims < 0 or claims > 100000:
        return {"error": "The claims must be a whole number from zero to one hundred thousand."}
    claims = int(claims)
    verified_claims = inp.get("verified_claims")
    if not _is_whole(verified_claims) or verified_claims < 0 or verified_claims > 100000:
        return {"error": "The verified claims must be a whole number from zero to one hundred thousand."}
    verified_claims = int(verified_claims)
    checks_per_claim = inp.get("checks_per_claim")
    if not _is_whole(checks_per_claim) or checks_per_claim < 0 or checks_per_claim > 1000:
        return {"error": "The checks per claim must be a whole number from zero to one thousand."}
    checks_per_claim = int(checks_per_claim)
    if verified_claims > claims:
        return {"error": "The verified claims cannot be more than the claims."}
    verification_rate = _r5(100 * verified_claims / claims) if claims > 0 else 0.0
    unverified_claims = claims - verified_claims
    total_checks = claims * checks_per_claim
    checks_per_verified = _r5(total_checks / verified_claims) if verified_claims > 0 else 0.0
    return {"claims": claims, "verified_claims": verified_claims, "checks_per_claim": checks_per_claim, "verification_rate": verification_rate, "unverified_claims": unverified_claims, "total_checks": total_checks, "checks_per_verified": checks_per_verified}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('claims'))} claims, {_fmt(inp.get('verified_claims'))} verified, {_fmt(inp.get('checks_per_claim'))} checks per claim"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The verification rate is {_fmt(inp.get('verified_claims'))} over {_fmt(inp.get('claims'))}, times one hundred, which is {_fmt(res['verification_rate'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The verification rate is {_fmt(inp.get('verified_claims'))} over {_fmt(inp.get('claims'))}, times one hundred, which is {_fmt(res['verification_rate'])}.",
            f"The unverified claims are {_fmt(inp.get('claims'))} minus {_fmt(inp.get('verified_claims'))}, which is {_fmt(res['unverified_claims'])}.",
            f"The total checks are {_fmt(inp.get('claims'))} times {_fmt(inp.get('checks_per_claim'))}, which is {_fmt(res['total_checks'])}."]

def alt_line(inp, res):
    return f"Add them back: the verified claims plus the unverified claims are {_fmt(inp.get('claims'))} claims in all."

def alt_agrees(inp, res):
    return int(inp.get("verified_claims")) + res["unverified_claims"] == int(inp.get("claims"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"verification rate {_fmt(res['verification_rate'])}",
            f"unverified claims {_fmt(res['unverified_claims'])}",
            f"total checks {_fmt(res['total_checks'])}",
            f"checks per verified claim {_fmt(res['checks_per_verified'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(10, 201)
        v = rng.randrange(0, c + 1)
        if v * 100 // c > 80:
            over += 1
    return f"100 seeded checks: {over} over eighty percent verified and {100 - over} at or under it."

inputs = {'claims': 120, 'verified_claims': 108, 'checks_per_claim': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

