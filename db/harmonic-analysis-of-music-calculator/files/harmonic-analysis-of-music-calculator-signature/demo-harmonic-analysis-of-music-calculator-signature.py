"""Demo program for the Harmonic Analysis of Music Calculator Database (harmonic-analysis-of-music-calculator-signature).
Run: python3 demo-harmonic-analysis-of-music-calculator-signature.py
The calculator computes from the numbers given.
"""
# harmonic-analysis-of-music-calculator-signature record 1: What A Harmonic Analysis of Music Calculator Is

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
    fundamental = inp.get("fundamental")
    if not _is_num(fundamental) or fundamental < 55 or fundamental > 1000:
        return {"error": "The fundamental must be a number from fifty-five to one thousand."}
    harmonics = inp.get("harmonics")
    if not _is_whole(harmonics) or harmonics < 1 or harmonics > 32:
        return {"error": "The harmonics must be a whole number from one to thirty-two."}
    notes = inp.get("notes")
    if not _is_whole(notes) or notes < 1 or notes > 1000:
        return {"error": "The notes must be a whole number from one to one thousand."}
    top = _r5(fundamental * harmonics)
    mean = _r5(fundamental * (harmonics + 1) / 2)
    total = _r5(fundamental * harmonics * (harmonics + 1) / 2)
    nph = _r5(notes / harmonics)
    return {"fundamental": fundamental, "harmonics": int(harmonics), "notes": int(notes), "top_freq": top, "mean_freq": mean, "total_freq": total, "notes_per_harmonic": nph}
def _inputs_phrase(inp):
    return f"a tone of {_fmt(inp.get('fundamental'))} hertz with {_fmt(inp.get('harmonics'))} harmonics and {_fmt(inp.get('notes'))} notes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The top frequency is {_fmt(inp.get('fundamental'))} times {_fmt(inp.get('harmonics'))}, which is {_fmt(res['top_freq'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The top frequency is {_fmt(inp.get('fundamental'))} times {_fmt(inp.get('harmonics'))}, which is {_fmt(res['top_freq'])}." , f"The mean frequency is {_fmt(inp.get('fundamental'))} times {_fmt(inp.get('harmonics'))} plus one over two, which is {_fmt(res['mean_freq'])}." , f"The notes per harmonic are {_fmt(inp.get('notes'))} over {_fmt(inp.get('harmonics'))}, which is {_fmt(res['notes_per_harmonic'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the mean frequency times the harmonics is {_fmt(_r5(res['mean_freq'] * res['harmonics']))}, which is the total frequency." 
def alt_agrees(inp, res):
    return abs(res["total_freq"] - res["mean_freq"] * res["harmonics"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"top frequency {_fmt(res['top_freq'])}", f"mean frequency {_fmt(res['mean_freq'])}", f"total frequency {_fmt(res['total_freq'])}", f"notes per harmonic {_fmt(res['notes_per_harmonic'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(5500, 100001) / 100.0
        h = rng.randrange(1, 33)
        if f * h > 1000:
            over += 1
    return f'100 seeded tones: {over} with a top frequency over one thousand and {100 - over} at or under one thousand.'

inputs = {'fundamental': 220, 'harmonics': 8, 'notes': 32}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

