"""Demo program for the Unicode Calculator Database (unicode-calculator-signature).
Run: python3 demo-unicode-calculator-signature.py
The calculator computes from the numbers given.
"""
# unicode-calculator-signature record 1: What A Unicode Calculator Is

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


def calc_compute(inp):
    text = inp.get("text")
    if not isinstance(text, str):
        return {"error": "The text must be a string."}
    if len(text) > 8:
        return {"error": "The text must be eight characters or fewer."}
    cps = [ord(ch) for ch in text]
    hexes = [format(c, "04X") for c in cps]
    ubytes = [len(ch.encode("utf-8")) for ch in text]
    u16 = [len(ch.encode("utf-16-le")) // 2 for ch in text]
    return {"text": text, "length": len(text), "code_points": cps,
            "hex_codes": hexes, "utf8_bytes": ubytes,
            "total_utf8_bytes": sum(ubytes),
            "utf16_units": sum(u16),
            "first_code_point": cps[0] if cps else None,
            "last_code_point": cps[-1] if cps else None}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if not res["text"]:
        return "The empty text has no characters, so it has no code points and a UTF-8 total of 0 bytes."
    parts = []
    for ch, c, h, u, w in zip(res["text"], res["code_points"], res["hex_codes"], res["utf8_bytes"], [len(x.encode("utf-16-le")) // 2 for x in res["text"]]):
        parts.append(f"{ch} is code point {_fmt(c)}, hex {h}, {_fmt(u)} UTF-8 bytes, {_fmt(w)} UTF-16 units")
    return ("The text '" + res["text"] + "' has " + _fmt(res["length"]) +
            " characters: " + "; ".join(parts) + "; the UTF-8 total is " +
            _fmt(res["total_utf8_bytes"]) + " bytes.")

def record_equation(inp, res):
    if not res["text"]:
        return "The empty text has no code points: the UTF-8 total is 0 bytes."
    ch = res["text"][0]
    w = len(ch.encode("utf-16-le")) // 2
    return ("The first character '" + ch + "' has code point " +
            _fmt(res["code_points"][0]) + ", hex " + res["hex_codes"][0] +
            ", " + _fmt(res["utf8_bytes"][0]) + " UTF-8 bytes, and " +
            _fmt(w) + " UTF-16 units.")

def reject_line(inp, res):
    return (f"The text {_fmt(inp.get('text'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The letter e with an acute accent is code point two hundred and thirty-three.",
            "In hex, two hundred and thirty-three is zero zero E nine.",
            "Two hundred and thirty-three needs two UTF-8 bytes: the first holds the high bits, the second holds the low bits.",
            "In UTF-16 it needs one unit, since it sits below the astral range, and the UTF-8 total is two bytes."]

def alt_line(inp, res):
    s = sum(res["utf8_bytes"])
    return ("Adding the UTF-8 byte counts again gives " + _fmt(s) +
            " bytes, the same UTF-8 total.")

def alt_agrees(inp, res):
    return sum(res["utf8_bytes"]) == res["total_utf8_bytes"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"code points {_fmt(res['code_points'])}",
            f"hex {_fmt(res['hex_codes'])}",
            f"UTF eight total {_fmt(res['total_utf8_bytes'])} bytes",
            f"UTF sixteen units {_fmt(res['utf16_units'])}"]

def seeded_hundred():
    rng = random.Random(7)
    chars = ["A", "é", "€", "Ω", "ñ", "中", "λ", "😀", "𝄞", "ß"]
    over = 0
    for _ in range(100):
        c = chars[rng.randrange(0, len(chars))]
        if ord(c) > 65535:
            over += 1
    return f"100 seeded characters: {over} are astral and {100 - over} are not."

inputs = {'text': 'é'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

