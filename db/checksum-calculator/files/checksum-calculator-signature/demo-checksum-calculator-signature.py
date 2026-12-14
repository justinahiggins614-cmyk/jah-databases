"""Demo program for the Checksum Calculator Database (checksum-calculator-signature).
Run: python3 demo-checksum-calculator-signature.py
The calculator computes from the numbers given.
"""
# checksum-calculator-signature record 1: What A Checksum Calculator Is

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


import binascii, zlib

ALGOS = ("crc32", "adler32", "fletcher16", "sum8")
DISPLAY = {"crc32": "CRC thirty-two", "adler32": "Adler thirty-two",
           "fletcher16": "Fletcher sixteen", "sum8": "sum eight"}
WIDTH = {"crc32": 8, "adler32": 8, "fletcher16": 4, "sum8": 2}

def _fletcher16(data):
    s1 = 0
    s2 = 0
    for b in data:
        s1 = (s1 + b) % 255
        s2 = (s2 + s1) % 255
    return (s2 << 8) | s1

def _checksum(data, algo):
    if algo == "crc32":
        return binascii.crc32(data) & 0xFFFFFFFF
    if algo == "adler32":
        return zlib.adler32(data) & 0xFFFFFFFF
    if algo == "fletcher16":
        return _fletcher16(data)
    return sum(data) % 256

def calc_compute(inp):
    text = inp.get("text")
    algo = inp.get("algorithm")
    if not isinstance(text, str):
        return {"error": "The text must be a string."}
    if len(text) > 32:
        return {"error": "The text must be thirty-two characters or fewer."}
    if algo not in ALGOS:
        return {"error": "The algorithm must be CRC thirty-two, Adler thirty-two, Fletcher sixteen, or sum eight."}
    data = text.encode("utf-8")
    val = _checksum(data, algo)
    return {"text": text, "algorithm": algo, "checksum": val,
            "checksum_hex": format(val, "0%dX" % WIDTH[algo]),
            "byte_count": len(data)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("The " + DISPLAY[res["algorithm"]] + " checksum of '" + res["text"] +
            "' is " + _fmt(res["checksum"]) + ", hex " + res["checksum_hex"] +
            ", over " + _fmt(res["byte_count"]) + " bytes.")

def record_equation(inp, res):
    return ("The " + DISPLAY[res["algorithm"]] + " checksum of '" +
            res["text"] + "' is " + _fmt(res["checksum"]) +
            ", which is hex " + res["checksum_hex"] + ".")

def reject_line(inp, res):
    return (f"The text {_fmt(inp.get('text'))} under {_fmt(inp.get('algorithm'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The text abc is three bytes: a is ninety-seven, b is ninety-eight, c is ninety-nine.",
            "The CRC rule divides the bytes as a long binary number by a fixed divisor and keeps the remainder.",
            "The remainder is three five two four four one C two in hex, which is eight nine one five six eight five seven eight.",
            "The same text always gives the same checksum, and any change to the text changes the remainder."]

def alt_line(inp, res):
    return ("The hex " + res["checksum_hex"] + " read as a number is " +
            _fmt(res["checksum"]) + ", the same checksum.")

def alt_agrees(inp, res):
    return int(res["checksum_hex"], 16) == res["checksum"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"checksum {_fmt(res['checksum'])}",
            f"hex {res['checksum_hex']}",
            f"byte count {_fmt(res['byte_count'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = "".join(chr(rng.randrange(97, 123)) for _ in range(5))
        if (binascii.crc32(t.encode("utf-8")) & 0xFFFFFFFF) > 2147483648:
            over += 1
    return f"100 seeded texts: {over} have a CRC checksum over half the range and {100 - over} at or under it."

inputs = {'text': 'abc', 'algorithm': 'crc32'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

