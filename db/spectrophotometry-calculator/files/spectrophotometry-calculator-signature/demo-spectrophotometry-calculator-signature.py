"""Demo program for the Spectrophotometry Calculator Database (spectrophotometry-calculator-signature).
Run: python3 demo-spectrophotometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# spectrophotometry-calculator-signature record 1: What A Spectrophotometry Calculator Is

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
    a = inp.get("absorbance")
    l = inp.get("path_length")
    e = inp.get("molar_absorptivity")
    n = inp.get("samples")
    if not _is_num(a) or a < 0 or a > 10:
        return {"error": "The absorbance must be a number from zero to ten."}
    if not _is_num(l) or l <= 0 or l > 1000000:
        return {"error": "The path length must be a number greater than zero and no more than one million."}
    if not _is_num(e) or e <= 0 or e > 1000000:
        return {"error": "The molar absorptivity must be a number greater than zero and no more than one million."}
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The samples must be a whole number from one to one hundred thousand."}
    conc = _r5(a / (e * l))
    trans = _r5(10 ** (-a) * 100)
    pa = _r5(100 - trans)
    cps = _r5(conc / n)
    return {"absorbance": a, "path_length": l,
            "molar_absorptivity": e, "samples": int(n),
            "concentration": conc, "transmittance_pct": trans,
            "percent_absorbed": pa, "concentration_per_sample": cps}
def _inputs_phrase(inp):
    return f"a spectrophotometry of absorbance {_fmt(inp.get('absorbance'))} over path {_fmt(inp.get('path_length'))} with absorptivity {_fmt(inp.get('molar_absorptivity'))} across {_fmt(inp.get('samples'))} samples" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The concentration is {_fmt(inp.get('absorbance'))} over {_fmt(inp.get('molar_absorptivity'))} times {_fmt(inp.get('path_length'))}, which is {_fmt(res['concentration'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The concentration is {_fmt(inp.get('absorbance'))} over {_fmt(inp.get('molar_absorptivity'))} times {_fmt(inp.get('path_length'))}, which is {_fmt(res['concentration'])}." , f"The transmittance is ten to the power of minus {_fmt(inp.get('absorbance'))} times one hundred, which is {_fmt(res['transmittance_pct'])}." , f"The percent absorbed is one hundred minus {_fmt(res['transmittance_pct'])}, which is {_fmt(res['percent_absorbed'])}." ]
def alt_line(inp, res):
    return f"Check the light the other way: the transmittance plus the percent absorbed is {_fmt(_r5(res['transmittance_pct'] + res['percent_absorbed']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs(_r5(res["transmittance_pct"] + res["percent_absorbed"]) - 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"concentration {_fmt(res['concentration'])}", f"transmittance {_fmt(res['transmittance_pct'])}", f"percent absorbed {_fmt(res['percent_absorbed'])}", f"concentration per sample {_fmt(res['concentration_per_sample'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 1001) / 100
        if 10 ** (-a) * 100 > 50:
            over += 1
    return f'100 seeded readings: {over} with a transmittance over fifty and {100 - over} at or under it.'

inputs = {'absorbance': 0.6, 'path_length': 1, 'molar_absorptivity': 10000, 'samples': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

