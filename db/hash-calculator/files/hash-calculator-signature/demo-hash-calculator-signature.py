"""Demo program for the Hash Calculator Database (hash-calculator-signature).
Run: python3 demo-hash-calculator-signature.py
The calculator computes from the numbers given.
"""
# hash-calculator-signature record 1: What A Hash Calculator Is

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


import hashlib

ALGOS = ("md5", "sha1", "sha256", "sha512")
DISPLAY = {"md5": "MD five", "sha1": "SHA one",
           "sha256": "SHA two hundred and fifty-six",
           "sha512": "SHA five hundred and twelve"}

def calc_compute(inp):
    text = inp.get("text")
    algo = inp.get("algorithm")
    if not isinstance(text, str):
        return {"error": "The text must be a string."}
    if len(text) > 32:
        return {"error": "The text must be thirty-two characters or fewer."}
    if algo not in ALGOS:
        return {"error": "The algorithm must be MD five, SHA one, SHA two hundred and fifty-six, or SHA five hundred and twelve."}
    digest = hashlib.new(algo, text.encode("utf-8")).hexdigest()
    return {"text": text, "algorithm": algo, "digest": digest,
            "digest_length": len(digest), "digest_bits": len(digest) * 4}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("The " + DISPLAY[res["algorithm"]] + " digest of '" + res["text"] +
            "' is " + res["digest"] + ", " + _fmt(res["digest_length"]) +
            " hex characters, " + _fmt(res["digest_bits"]) + " bits.")

def record_equation(inp, res):
    return ("The " + DISPLAY[res["algorithm"]] + " digest of '" +
            res["text"] + "' is " + res["digest"] + ".")

def reject_line(inp, res):
    return (f"The text {_fmt(inp.get('text'))} under {_fmt(inp.get('algorithm'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The text abc is three bytes: a is ninety-seven, b is ninety-eight, c is ninety-nine.",
            "The digest mixes those bytes through sixty-four rounds of fixed mixing, so every input bit touches every output bit.",
            "The result is sixty-four hex characters, which is two hundred and fifty-six bits.",
            "The same text always gives the same digest, and any change to the text gives a wholly different digest."]

def alt_line(inp, res):
    return ("The digest has " + _fmt(res["digest_length"]) +
            " characters, four bits each, which is " +
            _fmt(res["digest_bits"]) + " bits, the same digest length.")

def alt_agrees(inp, res):
    return len(res["digest"]) * 4 == res["digest_bits"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"digest {res['digest']}",
            f"digest length {_fmt(res['digest_length'])}",
            f"digest bits {_fmt(res['digest_bits'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = "".join(chr(rng.randrange(97, 123)) for _ in range(3))
        d = hashlib.new("md5", t.encode("utf-8")).hexdigest()
        if d.startswith("0"):
            over += 1
    return f"100 seeded texts: {over} have a digest starting with zero and {100 - over} do not."

inputs = {'text': 'abc', 'algorithm': 'sha256'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

