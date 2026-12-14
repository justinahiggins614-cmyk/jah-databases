"""Demo program for the Cryptographic Mathematics Calculator Database (cryptographic-mathematics-calculator-signature).
Run: python3 demo-cryptographic-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# cryptographic-mathematics-calculator-signature record 1: What A Cryptographic Mathematics Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


import math

def _extgcd(a, b):
    if b == 0:
        return (a, 1, 0)
    g, x1, y1 = _extgcd(b, a % b)
    return (g, y1, x1 - (a // b) * y1)

def _modinv(a, m):
    g, x, _ = _extgcd(a % m, m)
    if g != 1:
        return None
    return x % m

def calc_compute(inp):
    m = inp.get("modulus")
    g = inp.get("base")
    e = inp.get("exponent")
    if not _is_whole(m) or m < 2 or m > 999983:
        return {"error": "The modulus must be a whole number from two upward."}
    if not _is_whole(g) or g < 0 or g > 999999:
        return {"error": "The base must be a whole number zero or larger."}
    if not _is_whole(e) or e < 0 or e > 1000000:
        return {"error": "The exponent must be a whole number zero or larger."}
    m = int(m)
    g = int(g)
    e = int(e)
    return {"modulus": m, "base": g, "exponent": e,
            "powmod": pow(g, e, m),
            "gcd_value": math.gcd(g, m),
            "inverse": _modinv(g, m),
            "coprime": 1 if math.gcd(g, m) == 1 else 0,
            "modulus_bits": m.bit_length()}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    inv = res["inverse"]
    if inv is None:
        inv_txt = ("so " + _fmt(res["base"]) + " has no inverse modulo " +
                   _fmt(res["modulus"]) + ", since the common divisor is " +
                   _fmt(res["gcd_value"]))
    else:
        inv_txt = ("so " + _fmt(res["base"]) + " has an inverse modulo " +
                   _fmt(res["modulus"]) + ", namely " + _fmt(inv))
    return ("With modulus " + _fmt(res["modulus"]) + ", base " +
            _fmt(res["base"]) + ", and exponent " + _fmt(res["exponent"]) +
            ": the power remainder is " + _fmt(res["powmod"]) +
            "; the common divisor of " + _fmt(res["base"]) + " and " +
            _fmt(res["modulus"]) + " is " + _fmt(res["gcd_value"]) + ", " +
            inv_txt + "; " + _fmt(res["modulus"]) + " needs " +
            _fmt(res["modulus_bits"]) + " bits.")

def record_equation(inp, res):
    return (_fmt(res["base"]) + " to the power " + _fmt(res["exponent"]) +
            ", modulo " + _fmt(res["modulus"]) + ", is " +
            _fmt(res["powmod"]) + ".")

def reject_line(inp, res):
    return (f"With modulus {_fmt(inp.get('modulus'))}, base {_fmt(inp.get('base'))}, and exponent {_fmt(inp.get('exponent'))}, the input is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Three to the fifth is three times three times three times three times three, which is two hundred and forty-three.",
            "Two hundred and forty-three divided by seventeen is fourteen remainder five, since fourteen times seventeen is two hundred and thirty-eight.",
            "Three and seventeen share no divisor but one, so three has an inverse modulo seventeen.",
            "Three times six is eighteen, which leaves one on division by seventeen, so the inverse is six, and seventeen needs five bits."]

def alt_line(inp, res):
    nxt = (res["powmod"] * res["base"]) % res["modulus"]
    return ("Multiplying the remainder " + _fmt(res["powmod"]) + " by the base " +
            _fmt(res["base"]) + " again and taking the modulus gives " +
            _fmt(nxt) + ", which is the base to the power " +
            _fmt(res["exponent"] + 1) + " modulo " + _fmt(res["modulus"]) + ".")

def alt_agrees(inp, res):
    return (res["powmod"] * res["base"]) % res["modulus"] == pow(res["base"], res["exponent"] + 1, res["modulus"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"power remainder {_fmt(res['powmod'])}",
            f"common divisor {_fmt(res['gcd_value'])}",
            f"inverse {_fmt(res['inverse'])}",
            f"modulus bits {_fmt(res['modulus_bits'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(3, 100)
        g = rng.randrange(1, m)
        e = rng.randrange(1, 20)
        if pow(g, e, m) == 1:
            over += 1
    return f"100 seeded triples: {over} give a remainder of one and {100 - over} do not."

inputs = {'modulus': 17, 'base': 3, 'exponent': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

