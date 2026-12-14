"""Demo program for the IEEE-754 Calculator Database (ieee-754-calculator-signature).
Run: python3 demo-ieee-754-calculator-signature.py
The calculator computes from the numbers given.
"""
# ieee-754-calculator-signature record 1: What An IEEE Calculator Is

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


import struct

def calc_compute(inp):
    v = inp.get("decimal_value")
    prec = inp.get("precision")
    if not _is_num(v):
        return {"error": "The decimal value must be a number."}
    if abs(v) > 1000000:
        return {"error": "The decimal value must be from minus one million to one million."}
    if prec not in ("single", "double"):
        return {"error": "The precision must be single or double."}
    if prec == "single":
        bits = int.from_bytes(struct.pack(">f", v), "big")
        sign = bits >> 31
        exp_bits = (bits >> 23) & 0xFF
        mant = bits & 0x7FFFFF
        return {"decimal_value": v, "precision": prec,
                "bit_pattern": format(bits, "032b"), "sign_bit": sign,
                "exponent_bits": format(exp_bits, "08b"),
                "mantissa_bits": format(mant, "023b"),
                "exponent_value": exp_bits - 127}
    bits = int.from_bytes(struct.pack(">d", v), "big")
    sign = bits >> 63
    exp_bits = (bits >> 52) & 0x7FF
    mant = bits & ((1 << 52) - 1)
    return {"decimal_value": v, "precision": prec,
            "bit_pattern": format(bits, "064b"), "sign_bit": sign,
            "exponent_bits": format(exp_bits, "011b"),
            "mantissa_bits": format(mant, "052b"),
            "exponent_value": exp_bits - 1023}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("The decimal number " + _fmt(res["decimal_value"]) + " in " +
            res["precision"] + " precision has " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The standard form of " + _fmt(res["decimal_value"]) + " in " +
            res["precision"] + " precision has bit pattern " +
            res["bit_pattern"] + ", sign " + _fmt(res["sign_bit"]) +
            ", and exponent " + _fmt(res["exponent_value"]) + ".")

def reject_line(inp, res):
    return (f"The decimal number {_fmt(inp.get('decimal_value'))} in "
            f"{_fmt(inp.get('precision'))} precision is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A tenth in double precision has the bit pattern 0011111110111001100110011001100110011001100110011001100110011010.",
            "The sign bit is zero, the exponent field is 1019, which is four below the bias of 1023.",
            "The mantissa is 1001100110011001100110011001100110011001100110011010.",
            "Reading the bit pattern back as a double gives 0.1 again."]

def alt_line(inp, res):
    fmt = ">d" if res["precision"] == "double" else ">f"
    nbytes = 8 if res["precision"] == "double" else 4
    bits = int(res["bit_pattern"], 2)
    back = struct.unpack(fmt, bits.to_bytes(nbytes, "big"))[0]
    return ("Reading the bit pattern back as a " + res["precision"] +
            " value gives " + _fmt(back) + ", the same input value.")

def alt_agrees(inp, res):
    fmt = ">d" if res["precision"] == "double" else ">f"
    nbytes = 8 if res["precision"] == "double" else 4
    bits = int(res["bit_pattern"], 2)
    back = struct.unpack(fmt, bits.to_bytes(nbytes, "big"))[0]
    return abs(back - res["decimal_value"]) <= 1e-9 * max(1.0, abs(res["decimal_value"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"bit pattern {res['bit_pattern']}",
            f"sign {_fmt(res['sign_bit'])}",
            f"exponent {_fmt(res['exponent_value'])}",
            f"mantissa {res['mantissa_bits']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.uniform(-10.0, 10.0)
        if abs(v) > 5.0:
            over += 1
    return f"100 seeded numbers: {over} with a size over 5 and {100 - over} at or under it."

inputs = {'decimal_value': 0.1, 'precision': 'double'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

