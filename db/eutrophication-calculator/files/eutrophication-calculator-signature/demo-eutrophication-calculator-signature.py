"""Demo program for the Eutrophication Calculator Database (eutrophication-calculator-signature).
Run: python3 demo-eutrophication-calculator-signature.py
The calculator computes from the numbers given.
"""
# eutrophication-calculator-signature record 1: What An Eutrophication Calculator Is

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
    sd = inp.get("secchi_m")
    chl = inp.get("chlorophyll_ug_l")
    tp = inp.get("phosphorus_ug_l")
    if not _is_num(sd) or sd < 0.1 or sd > 100:
        return {"error": "The secchi depth must be a number from one tenth to one hundred."}
    if not _is_num(chl) or chl < 0.1 or chl > 1000:
        return {"error": "The chlorophyll must be a number from one tenth to one thousand."}
    if not _is_num(tp) or tp < 0.1 or tp > 1000:
        return {"error": "The phosphorus must be a number from one tenth to one thousand."}
    a = _r5(60 - 14.41 * math.log(sd))
    b = _r5(9.81 * math.log(chl) + 30.6)
    c = _r5(14.42 * math.log(tp) + 4.15)
    m = _r5((a + b + c) / 3)
    return {"secchi_m": sd, "chlorophyll_ug_l": chl, "phosphorus_ug_l": tp,
            "tsi_secchi": a, "tsi_chlorophyll": b, "tsi_phosphorus": c, "mean_tsi": m}
def _inputs_phrase(inp):
    return f"a lake with secchi depth {_fmt(inp.get('secchi_m'))} metres, chlorophyll {_fmt(inp.get('chlorophyll_ug_l'))} micrograms per litre, and phosphorus {_fmt(inp.get('phosphorus_ug_l'))} micrograms per litre" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean trophic index is the three indices added and divided by three, which is {_fmt(res['mean_tsi'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The secchi index is sixty minus fourteen point four one times the natural log of {_fmt(inp.get('secchi_m'))}, which is {_fmt(res['tsi_secchi'])}." , f"The chlorophyll index is nine point eight one times the natural log of {_fmt(inp.get('chlorophyll_ug_l'))} plus thirty point six, which is {_fmt(res['tsi_chlorophyll'])}." , f"The phosphorus index is fourteen point four two times the natural log of {_fmt(inp.get('phosphorus_ug_l'))} plus four point one five, which is {_fmt(res['tsi_phosphorus'])}. The mean of the three is {_fmt(res['mean_tsi'])}." ]
def alt_line(inp, res):
    return f"Check the mean the other way: the three indices added and divided by three is {_fmt(_r5((res['tsi_secchi'] + res['tsi_chlorophyll'] + res['tsi_phosphorus']) / 3))}, which is the mean." 
def alt_agrees(inp, res):
    return abs(res["mean_tsi"] - _r5((res["tsi_secchi"] + res["tsi_chlorophyll"] + res["tsi_phosphorus"]) / 3)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"secchi index {_fmt(res['tsi_secchi'])}", f"chlorophyll index {_fmt(res['tsi_chlorophyll'])}", f"phosphorus index {_fmt(res['tsi_phosphorus'])}", f"mean index {_fmt(res['mean_tsi'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sd = rng.randrange(10, 10001) / 100
        chl = rng.randrange(10, 100001) / 100
        tp = rng.randrange(10, 100001) / 100
        a = _r5(60 - 14.41 * math.log(sd))
        b = _r5(9.81 * math.log(chl) + 30.6)
        c = _r5(14.42 * math.log(tp) + 4.15)
        if _r5((a + b + c) / 3) > 50:
            over += 1
    return f'100 seeded lakes: {over} with a mean index over fifty and {100 - over} at or under it.'

inputs = {'secchi_m': 2, 'chlorophyll_ug_l': 10, 'phosphorus_ug_l': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

