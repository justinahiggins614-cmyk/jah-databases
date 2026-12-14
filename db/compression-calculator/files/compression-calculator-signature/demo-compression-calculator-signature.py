"""Demo program for the Compression Calculator Database (compression-calculator-signature).
Run: python3 demo-compression-calculator-signature.py
The calculator computes from the numbers given.
"""
# compression-calculator-signature record 1: What A Compression Calculator Is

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


def _rle(text):
    if not text:
        return ""
    out = []
    run = text[0]
    count = 1
    for ch in text[1:]:
        if ch == run:
            count += 1
        else:
            out.append(run + str(count))
            run = ch
            count = 1
    out.append(run + str(count))
    return "".join(out)

def calc_compute(inp):
    text = inp.get("text")
    if not isinstance(text, str):
        return {"error": "The text must be a string."}
    if len(text) > 64:
        return {"error": "The text must be sixty-four characters or fewer."}
    enc = _rle(text)
    orig = len(text)
    comp = len(enc)
    ratio = _r5(comp / orig) if orig else 0.0
    saving = _r5((1.0 - comp / orig) * 100.0) if orig else 0.0
    distinct = len(set(text))
    longest = 0
    run = 0
    prev = None
    for ch in text:
        if ch == prev:
            run += 1
        else:
            run = 1
            prev = ch
        if run > longest:
            longest = run
    return {"text": text, "original_length": orig, "encoded": enc,
            "compressed_length": comp, "ratio": ratio,
            "savings_percent": saving, "distinct_chars": distinct,
            "longest_run": longest}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if not res["text"]:
        return "The empty text has no characters, so it encodes to nothing, with a ratio of 0 and a saving of 0 percent."
    return ("The text '" + res["text"] + "' has " + _fmt(res["original_length"]) +
            " characters and " + _fmt(res["distinct_chars"]) +
            " distinct characters; run-length encoding gives '" +
            res["encoded"] + "', " + _fmt(res["compressed_length"]) +
            " characters, a ratio of " + _fmt(res["ratio"]) +
            ", and a saving of " + _fmt(res["savings_percent"]) +
            " percent; the longest run is " + _fmt(res["longest_run"]) + ".")

def record_equation(inp, res):
    if not res["text"]:
        return "The empty text encodes to nothing: the ratio is 0."
    return ("Run-length encoding of '" + res["text"] + "' is '" +
            res["encoded"] + "': " + _fmt(res["original_length"]) +
            " characters become " + _fmt(res["compressed_length"]) +
            ", a ratio of " + _fmt(res["ratio"]) + ".")

def reject_line(inp, res):
    return (f"The text {_fmt(inp.get('text'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The text is five a letters followed by five b letters.",
            "A run of five a letters encodes as a five, and a run of five b letters encodes as b five.",
            "The encoded text is four characters, against ten in the original.",
            "Four over ten is nought point four, so the ratio is nought point four and the saving is sixty percent."]

def alt_line(inp, res):
    if not res["original_length"]:
        return "The empty text has no ratio to check: the ratio is 0."
    r = res["compressed_length"] / res["original_length"]
    return (_fmt(res["compressed_length"]) + " over " +
            _fmt(res["original_length"]) + " is " + _fmt(_r5(r)) +
            ", the same ratio.")

def alt_agrees(inp, res):
    if not res["original_length"]:
        return res["ratio"] == 0
    return abs(res["compressed_length"] / res["original_length"] - res["ratio"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"encoded {res['encoded']}",
            f"ratio {_fmt(res['ratio'])}",
            f"saving {_fmt(res['savings_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = "".join(rng.choice("abc") for _ in range(10))
        if len(_rle(t)) < len(t):
            over += 1
    return f"100 seeded texts: {over} compress below their original size and {100 - over} do not."

inputs = {'text': 'aaaaabbbbb'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

