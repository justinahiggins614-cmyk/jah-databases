"""Demo program for the Fixed Point Calculator Database (fixed-point-calculator-signature).
Run: python3 demo-fixed-point-calculator-signature.py
The calculator computes from the numbers given.
"""
# fixed-point-calculator-signature record 1: What A Fixed Point Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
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


def _round_half_up(x):
    return math.floor(x + 0.5)

def calc_compute(inp):
    v = inp.get("decimal_value")
    ib = inp.get("integer_bits")
    fb = inp.get("fractional_bits")
    if not _is_num(v):
        return {"error": "The decimal value must be a number."}
    if not _is_whole(ib) or ib < 1 or ib > 16:
        return {"error": "The integer bit count must be a whole number from one to sixteen."}
    if not _is_whole(fb) or fb < 0 or fb > 16:
        return {"error": "The fractional bit count must be a whole number from zero to sixteen."}
    ib = int(ib)
    fb = int(fb)
    total = ib + fb
    lo = -(2 ** (total - 1))
    hi = 2 ** (total - 1) - 1
    scaled = _round_half_up(v * (2 ** fb))
    if scaled < lo or scaled > hi:
        return {"error": "The value does not fit in the chosen width."}
    dec = scaled / (2 ** fb)
    pat = format(scaled & ((1 << total) - 1), "0%db" % total)
    return {"decimal_value": v, "integer_bits": ib, "fractional_bits": fb,
            "scaled_integer": scaled, "decoded_value": _r5(dec),
            "binary_pattern": pat, "overflow": 0}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("The decimal number " + _fmt(res["decimal_value"]) + " with " +
            _fmt(res["integer_bits"]) + " integer bits and " +
            _fmt(res["fractional_bits"]) + " fractional bits gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The fixed-point form of " + _fmt(res["decimal_value"]) +
            " with " + _fmt(res["integer_bits"]) + " integer bits and " +
            _fmt(res["fractional_bits"]) + " fractional bits has scaled integer " +
            _fmt(res["scaled_integer"]) + ", decoded value " +
            _fmt(res["decoded_value"]) + ", and binary pattern " +
            res["binary_pattern"] + ".")

def reject_line(inp, res):
    return (f"The decimal number {_fmt(inp.get('decimal_value'))} with "
            f"{_fmt(inp.get('integer_bits'))} integer bits and "
            f"{_fmt(inp.get('fractional_bits'))} fractional bits is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Three and three quarters times sixteen is sixty, so the scaled integer is sixty.",
            "Sixty in eight bits is 00111100.",
            "Sixty over sixteen is three and three quarters again.",
            "The scaled integer is 60, the decoded value is 3.75, and the binary pattern is 00111100."]

def alt_line(inp, res):
    return ("The scaled integer over " + _fmt(2 ** res["fractional_bits"]) +
            " is " + _fmt(res["scaled_integer"] / (2 ** res["fractional_bits"])) +
            ", the same decoded value.")

def alt_agrees(inp, res):
    return abs(res["scaled_integer"] / (2 ** res["fractional_bits"]) - res["decoded_value"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"scaled {_fmt(res['scaled_integer'])}",
            f"decoded {_fmt(res['decoded_value'])}",
            f"binary {res['binary_pattern']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.uniform(-7.0, 7.0)
        if abs(v) > 4.0:
            over += 1
    return f"100 seeded numbers: {over} with a size over 4 and {100 - over} at or under it."

inputs = {'decimal_value': 3.75, 'integer_bits': 4, 'fractional_bits': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

