"""Demo program for the Inverse Problem Calculator Database (inverse-problem-calculator-signature).
Run: python3 demo-inverse-problem-calculator-signature.py
The calculator computes from the numbers given.
"""
# inverse-problem-calculator-signature record 1: What An Inverse Problem Calculator Is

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
    measurements = inp.get("measurements")
    unknowns = inp.get("unknowns")
    residual = inp.get("residual")
    if not _is_whole(measurements) or measurements < 1 or measurements > 10000:
        return {"error": "The measurements must be a whole number from one to ten thousand."}
    if not _is_whole(unknowns) or unknowns < 1 or unknowns > 1000:
        return {"error": "The unknowns must be a whole number from one to one thousand."}
    if not _is_num(residual) or residual < 0.01 or residual > 100:
        return {"error": "The residual must be a number from one hundredth to one hundred."}
    data_ratio = _r5(measurements / unknowns)
    residual_per = _r5(residual / measurements)
    reconstruction = _r5(unknowns * (1 - residual / 100))
    condition = _r5(measurements / unknowns * residual)
    return {"measurements": int(measurements), "unknowns": int(unknowns), "residual": residual, "data_ratio": data_ratio, "residual_per": residual_per, "reconstruction": reconstruction, "condition": condition}
def _inputs_phrase(inp):
    return f"An inverse problem calculator with measurements {_fmt(inp.get('measurements'))}, unknowns {_fmt(inp.get('unknowns'))}, residual {_fmt(inp.get('residual'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The data ratio is {_fmt(inp.get('measurements'))} over {_fmt(inp.get('unknowns'))}, which is {_fmt(res['data_ratio'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The data ratio is {_fmt(inp.get('measurements'))} over {_fmt(inp.get('unknowns'))}, which is {_fmt(res['data_ratio'])}.", f"The residual per measurement is {_fmt(inp.get('residual'))} over {_fmt(inp.get('measurements'))}, which is {_fmt(res['residual_per'])}.", f"The reconstruction is {_fmt(inp.get('unknowns'))} times one minus {_fmt(inp.get('residual'))} over one hundred, which is {_fmt(res['reconstruction'])}."]
def alt_line(inp, res):
    return f"Check the data ratio the other way: the measurements over the unknowns is {_fmt(_r5(res['measurements'] / res['unknowns']))}, which is the data ratio."
def alt_agrees(inp, res):
    return abs(res['data_ratio'] - (res['measurements'] / res['unknowns'])) <= 0.00001 * max(1, abs(res['data_ratio']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"data ratio {_fmt(res['data_ratio'])}", f"residual per measurement {_fmt(res['residual_per'])}", f"reconstruction {_fmt(res['reconstruction'])}", f"condition {_fmt(res['condition'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"measurements": rng.randrange(1, 10001), "unknowns": rng.randrange(1, 1001), "residual": rng.randrange(1, 10001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['data_ratio'] > 5:
            over += 1
    return f'100 seeded inverse problem calculators: {over} with data ratio over 5 and {100 - over} at or under it.'

inputs = {'measurements': 100, 'unknowns': 20, 'residual': 2.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

