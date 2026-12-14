"""Demo program for the Algorithmic Information Calculator Database (algorithmic-information-calculator-signature).
Run: python3 demo-algorithmic-information-calculator-signature.py
The calculator computes from the numbers given.
"""
# algorithmic-information-calculator-signature record 1: What An Algorithmic Information Calculator Is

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

def _binent(p1):
    # Binary entropy in bits of a chance p1 (and its complement).
    t = 0.0
    for p in (p1, 1.0 - p1):
        if p > 0:
            t -= p * math.log2(p)
    return t

def _entropy_list(ps, base):
    tot = 0.0
    lb = math.log(base)
    for p in ps:
        if p > 0:
            tot -= p * math.log(p) / lb
    return tot

def _runs_of(text):
    # Count maximal runs of identical characters, by code point.
    chars = list(text)
    if not chars:
        return 0
    runs = 1
    for i in range(1, len(chars)):
        if chars[i] != chars[i - 1]:
            runs += 1
    return runs

def calc_compute(inp):
    text = inp.get("text")
    if not isinstance(text, str) or len(text) == 0:
        return {"error": "The text must hold at least one letter."}
    chars = list(text)
    raw = 8 * len(chars)
    runs = _runs_of(text)
    comp = 16 * runs
    ratio = _r5(raw / comp)
    return {"raw_bits": raw, "runs": runs, "compressed_bits": comp,
            "compression_ratio": ratio, "savings": raw - comp}

def _inputs_phrase(inp):
    return f'the text "{inp.get("text")}"'

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The text holds {_fmt(res['runs'])} runs, so sixteen times "
            f"{_fmt(res['runs'])} is {_fmt(res['compressed_bits'])} compressed bits.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    text = inp.get("text")
    return [f"The text holds {_fmt(len(list(text)))} characters, so the raw length is {_fmt(res['raw_bits'])} bits.",
            f"The text holds {_fmt(res['runs'])} runs, so the compressed length is {_fmt(res['runs'])} times sixteen, which is {_fmt(res['compressed_bits'])} bits.",
            f"The ratio is {_fmt(res['raw_bits'])} over {_fmt(res['compressed_bits'])}, which is {_fmt(res['compression_ratio'])}."]

def alt_line(inp, res):
    return (f"Work it back: {_fmt(res['compressed_bits'])} bits times {_fmt(res['compression_ratio'])} "
            f"is {_fmt(_r5(res['compressed_bits'] * res['compression_ratio']))} raw bits.")

def alt_agrees(inp, res):
    return abs(_r5(res["compressed_bits"] * res["compression_ratio"]) - res["raw_bits"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"raw bits {_fmt(res['raw_bits'])}",
            f"runs {_fmt(res['runs'])}",
            f"compressed bits {_fmt(res['compressed_bits'])}",
            f"compression ratio {_fmt(res['compression_ratio'])}",
            f"savings {_fmt(res['savings'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 21)
        text = "".join(rng.choice("abc") for _ in range(n))
        res = calc_compute({"text": text})
        if "error" not in res and res["compression_ratio"] > 1:
            over += 1
    return f"100 seeded texts: {over} compress to less than their raw length and {100 - over} do not."

inputs = {'text': 'aaaaabbbbb'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

