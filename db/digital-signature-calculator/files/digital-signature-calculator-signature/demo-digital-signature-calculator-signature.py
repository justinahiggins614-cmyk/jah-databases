"""Demo program for the Digital Signature Calculator Database (digital-signature-calculator-signature).
Run: python3 demo-digital-signature-calculator-signature.py
The calculator computes from the numbers given.
"""
# digital-signature-calculator-signature record 1: What A Digital Signature Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    h = inp.get("hash")
    d = inp.get("private_exponent")
    e = inp.get("public_exponent")
    n = inp.get("modulus")
    if not _is_whole(n) or n < 10 or n > 100:
        return {"error": "The modulus must be a whole number from ten to one hundred."}
    n = int(n)
    if not _is_whole(h) or h < 1 or h > n - 1:
        return {"error": "The hash must be a whole number from one up to one less than the modulus."}
    if not _is_whole(d) or d < 1 or d > 20:
        return {"error": "The private exponent must be a whole number from one to twenty."}
    if not _is_whole(e) or e < 1 or e > 20:
        return {"error": "The public exponent must be a whole number from one to twenty."}
    h = int(h)
    d = int(d)
    e = int(e)
    sig = pow(h, d, n)
    ver = pow(sig, e, n)
    return {"hash": h, "private_exponent": d, "public_exponent": e,
            "modulus": n, "signature": sig, "verified_value": ver,
            "verified": 1 if ver == h else 0}

def _inputs_phrase(inp):
    return (f"a hash of {_fmt(inp.get('hash'))} with exponents {_fmt(inp.get('private_exponent'))} "
            f"and {_fmt(inp.get('public_exponent'))} modulo {_fmt(inp.get('modulus'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The signature is the hash to the power of the private exponent, "
            f"modulo the modulus, which is {_fmt(res['signature'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The signature is the hash to the power of the private exponent, modulo the modulus, which is {_fmt(res['signature'])}.",
            f"The verified value is the signature to the power of the public exponent, modulo the modulus, which is {_fmt(res['verified_value'])}.",
            f"The verified value matches the hash, so the signature is verified." if res["verified"] == 1 else f"The verified value does not match the hash, so the signature is not verified."]

def alt_line(inp, res):
    return (f"Check from the signature side: raising the signature to the public "
            f"exponent returns the hash exactly when the signature is genuine.")

def alt_agrees(inp, res):
    return (pow(res["signature"], int(inp.get("public_exponent")), int(inp.get("modulus"))) == int(inp.get("hash"))) == (res["verified"] == 1)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"signature {_fmt(res['signature'])}",
            f"verified value {_fmt(res['verified_value'])}",
            f"verified {_fmt(res['verified'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(10, 101)
        h = rng.randrange(1, n)
        d = rng.randrange(1, 21)
        e = rng.randrange(1, 21)
        res = calc_compute({"hash": h, "private_exponent": d, "public_exponent": e, "modulus": n})
        if "error" not in res and res["verified"] == 1:
            over += 1
    return f"100 seeded signatures: {over} verified and {100 - over} not verified."

inputs = {'hash': 6, 'private_exponent': 3, 'public_exponent': 7, 'modulus': 33}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

