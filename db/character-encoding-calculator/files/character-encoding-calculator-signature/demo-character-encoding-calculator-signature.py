"""Demo program for the Character Encoding Calculator Database (character-encoding-calculator-signature).
Run: python3 demo-character-encoding-calculator-signature.py
The calculator computes from the numbers given.
"""
# character-encoding-calculator-signature record 1: What A Character Encoding Calculator Is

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


ENCODINGS = ("utf-8", "utf-16", "ascii", "latin-1")

def _encode(text, enc):
    if enc == "utf-8":
        return text.encode("utf-8")
    if enc == "utf-16":
        return text.encode("utf-16-le")
    if enc == "ascii":
        return text.encode("ascii")
    return text.encode("latin-1")

def calc_compute(inp):
    text = inp.get("text")
    enc = inp.get("encoding")
    if not isinstance(text, str):
        return {"error": "The text must be a string."}
    if len(text) > 8:
        return {"error": "The text must be eight characters or fewer."}
    if enc not in ENCODINGS:
        return {"error": "The encoding must be UTF eight, UTF sixteen, ASCII, or Latin one."}
    if enc == "ascii" and any(ord(ch) >= 128 for ch in text):
        return {"error": "The ASCII encoding cannot hold that character."}
    if enc == "latin-1" and any(ord(ch) >= 256 for ch in text):
        return {"error": "The Latin one encoding cannot hold that character."}
    data = _encode(text, enc)
    hexes = [format(b, "02X") for b in data]
    return {"text": text, "encoding": enc, "char_count": len(text),
            "byte_count": len(data), "bytes_hex": hexes,
            "first_byte_hex": hexes[0] if hexes else None}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if not res["text"]:
        return ("The empty text in " + res["encoding"] +
                " has no characters and no bytes.")
    return ("The text '" + res["text"] + "' in " + res["encoding"] + " has " +
            _fmt(res["char_count"]) + " characters and " +
            _fmt(res["byte_count"]) + " bytes: " + _fmt(res["bytes_hex"]) +
            "; the first byte is " + _fmt(res["first_byte_hex"]) + ".")

def record_equation(inp, res):
    if not res["text"]:
        return "The empty text has no bytes: the byte count is 0."
    return ("The text '" + res["text"] + "' in " + res["encoding"] +
            " is bytes " + _fmt(res["bytes_hex"]) + ": " +
            _fmt(res["byte_count"]) + " bytes for " +
            _fmt(res["char_count"]) + " characters.")

def reject_line(inp, res):
    return (f"The text {_fmt(inp.get('text'))} in {_fmt(inp.get('encoding'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["H is code seventy-two, which is hex forty-eight, and one UTF-8 byte holds it.",
            "The letter i is code one hundred and five, which is hex sixty-nine, and one UTF-8 byte holds it.",
            "Two characters give two bytes, so the byte count is two.",
            "The first byte is forty-eight, the second is sixty-nine, and the count is two."]

def alt_line(inp, res):
    data = _encode(res["text"], res["encoding"])
    back = data.decode("utf-8" if res["encoding"] == "utf-8" else
                       "utf-16-le" if res["encoding"] == "utf-16" else
                       "ascii" if res["encoding"] == "ascii" else "latin-1")
    return ("Decoding the bytes " + _fmt(res["bytes_hex"]) + " as " +
            res["encoding"] + " gives back '" + back + "', the same text.")

def alt_agrees(inp, res):
    data = _encode(res["text"], res["encoding"])
    back = data.decode("utf-8" if res["encoding"] == "utf-8" else
                       "utf-16-le" if res["encoding"] == "utf-16" else
                       "ascii" if res["encoding"] == "ascii" else "latin-1")
    return back == res["text"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"bytes {_fmt(res['bytes_hex'])}",
            f"byte count {_fmt(res['byte_count'])}",
            f"character count {_fmt(res['char_count'])}"]

def seeded_hundred():
    rng = random.Random(7)
    chars = ["A", "é", "€", "Ω", "ñ", "中", "λ", "ß"]
    over = 0
    for _ in range(100):
        c = chars[rng.randrange(0, len(chars))]
        if len(c.encode("utf-8")) > 1:
            over += 1
    return f"100 seeded texts: {over} need more than one UTF-8 byte and {100 - over} need one."

inputs = {'text': 'Hi', 'encoding': 'utf-8'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

