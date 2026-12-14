"""Demo program for the Boolean Binary Calculator Database (boolean-binary-calculator-signature).
Run: python3 demo-boolean-binary-calculator-signature.py
The calculator computes from the numbers given.
"""
# boolean-binary-calculator-signature record 1: What A Boolean Binary Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    a = inp.get("a")
    b = inp.get("b")
    bits = inp.get("bits")
    if not _is_whole(a) or a < 0 or a > 255:
        return {"error": "The first number must be a whole number from zero to two hundred fifty-five."}
    if not _is_whole(b) or b < 0 or b > 255:
        return {"error": "The second number must be a whole number from zero to two hundred fifty-five."}
    if not _is_whole(bits) or bits < 1 or bits > 8:
        return {"error": "The bits must be a whole number from one to eight."}
    a = int(a); b = int(b); bits = int(bits)
    and_ = a & b
    or_ = a | b
    xor = a ^ b
    masked = a & ((1 << bits) - 1)
    return {"a": a, "b": b, "bits": bits,
            "and_result": and_, "or_result": or_,
            "xor_result": xor, "masked": masked}
def _inputs_phrase(inp):
    return f"the numbers {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} with {_fmt(inp.get('bits'))} bits" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The and is {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))}, which is {_fmt(res['and_result'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The and is {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))}, which is {_fmt(res['and_result'])}." , f"The or is {_fmt(inp.get('a'))} or {_fmt(inp.get('b'))}, which is {_fmt(res['or_result'])}." , f"The masked is {_fmt(inp.get('a'))} masked to {_fmt(inp.get('bits'))} bits, which is {_fmt(res['masked'])}." ]
def alt_line(inp, res):
    return f"Check the or the other way: the and or the xor is {_fmt(res['and_result'] | res['xor_result'])}, which is the or." 
def alt_agrees(inp, res):
    return (res["and_result"] | res["xor_result"]) == res["or_result"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"and {_fmt(res['and_result'])}", f"or {_fmt(res['or_result'])}", f"xor {_fmt(res['xor_result'])}", f"masked {_fmt(res['masked'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"a": rng.randrange(0, 256), "b": rng.randrange(0, 256), "bits": rng.randrange(1, 9)}
        res = calc_compute(inp)
        if res["or_result"] > 100:
            over += 1
    return f'100 seeded boolean binary calculators: {over} over one hundred in the or and {100 - over} at or under one hundred in the or.'

inputs = {'a': 60, 'b': 90, 'bits': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

