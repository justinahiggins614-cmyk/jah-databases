"""Demo program for the Geodetic Survey Adjustment Calculator Database (geodetic-survey-adjustment-calculator-signature).
Run: python3 demo-geodetic-survey-adjustment-calculator-signature.py
The calculator computes from the numbers given.
"""
# geodetic-survey-adjustment-calculator-signature record 1: What A Geodetic Survey Adjustment Calculator Is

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
    d1 = inp.get("leg_one")
    d2 = inp.get("leg_two")
    D = inp.get("known_total")
    if not _is_num(d1) or d1 <= 0 or d1 > 100000:
        return {"error": "The first leg must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(d2) or d2 <= 0 or d2 > 100000:
        return {"error": "The second leg must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(D) or D <= 0 or D > 200000:
        return {"error": "The known total must be a number greater than zero and no more than two hundred thousand."}
    misc = _r5(D - (d1 + d2))
    c1 = _r5(misc * d1 / (d1 + d2))
    adj1 = _r5(d1 + c1)
    adj2 = _r5(d2 + _r5(misc * d2 / (d1 + d2)))
    return {"leg_one": d1, "leg_two": d2, "known_total": D,
            "misclosure": misc, "correction_one": c1, "adjusted_one": adj1, "adjusted_two": adj2}
def _inputs_phrase(inp):
    return f"a survey with legs {_fmt(inp.get('leg_one'))} and {_fmt(inp.get('leg_two'))} against a known total of {_fmt(inp.get('known_total'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The misclosure is the known total less the legs together, which is {_fmt(res['misclosure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The misclosure is the known total less the legs together, which is {_fmt(res['misclosure'])}." , f"The first correction is the misclosure times the first leg over the legs together, which is {_fmt(res['correction_one'])}." , f"The first adjusted leg is the first leg plus the first correction, which is {_fmt(res['adjusted_one'])}." ]
def alt_line(inp, res):
    return f"Check the adjusted legs the other way: the first adjusted leg plus the second adjusted leg is {_fmt(_r5(res['adjusted_one'] + res['adjusted_two']))}, which is the known total." 
def alt_agrees(inp, res):
    return abs(_r5(res["adjusted_one"] + res["adjusted_two"]) - res["known_total"]) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"misclosure {_fmt(res['misclosure'])}", f"first correction {_fmt(res['correction_one'])}", f"first adjusted leg {_fmt(res['adjusted_one'])}", f"second adjusted leg {_fmt(res['adjusted_two'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        D = rng.randrange(1, 400001) / 100
        if D - 200 > 0:
            over += 1
    return f'100 seeded surveys: {over} close long and {100 - over} close short or exact.'

inputs = {'leg_one': 100, 'leg_two': 100, 'known_total': 201}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

