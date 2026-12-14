"""Demo program for the RSA Mathematics Calculator Database (rsa-mathematics-calculator-signature).
Run: python3 demo-rsa-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# rsa-mathematics-calculator-signature record 1: What An RSA Mathematics Calculator Is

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

def calc_compute(inp):
    p = inp.get("p")
    q = inp.get("q")
    e = inp.get("e")
    if not _is_whole(p) or p < 2 or p > 1000:
        return {"error": "The first prime must be a whole number from two to one thousand."}
    if not _is_whole(q) or q < 2 or q > 1000:
        return {"error": "The second prime must be a whole number from two to one thousand."}
    if not _is_whole(e) or e < 2 or e > 1000:
        return {"error": "The public exponent must be a whole number from two to one thousand."}
    n = p * q
    phi = (p - 1) * (q - 1)
    if math.gcd(e, phi) != 1:
        return {"error": "The public exponent must share no common factor with phi."}
    old_r, r = e, phi
    old_s, s = 1, 0
    while r:
        qq = old_r // r
        old_r, r = r, old_r - qq * r
        old_s, s = s, old_s - qq * s
    d = old_s % phi
    bits = int(math.log2(n)) + 1
    return {"p": int(p), "q": int(q), "e": int(e), "n": n, "phi": phi,
            "d": d, "key_size_bits": bits}
def _inputs_phrase(inp):
    return f"an rsa key from primes {_fmt(inp.get('p'))} and {_fmt(inp.get('q'))} with public exponent {_fmt(inp.get('e'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The modulus is {_fmt(inp.get('p'))} times {_fmt(inp.get('q'))}, which is {_fmt(res['n'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The modulus is {_fmt(inp.get('p'))} times {_fmt(inp.get('q'))}, which is {_fmt(res['n'])}." , f"Phi is {_fmt(inp.get('p'))} minus one times {_fmt(inp.get('q'))} minus one, which is {_fmt(res['phi'])}." , f"The private exponent is the inverse of {_fmt(inp.get('e'))} modulo phi, which is {_fmt(res['d'])}." ]
def alt_line(inp, res):
    return f"Check the key the other way: the public exponent times the private exponent is {_fmt(res['e'] * res['d'])}, which leaves a remainder of one when divided by phi." 
def alt_agrees(inp, res):
    return (res["e"] * res["d"]) % res["phi"] == 1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"modulus {_fmt(res['n'])}", f"phi {_fmt(res['phi'])}", f"private exponent {_fmt(res['d'])}", f"key size {_fmt(res['key_size_bits'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(2, 1001)
        q = rng.randrange(2, 1001)
        if p * q > 10000:
            over += 1
    return f'100 seeded rsa keys: {over} with a modulus over ten thousand and {100 - over} at or under it.'

inputs = {'p': 6, 'q': 10, 'e': 14}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

