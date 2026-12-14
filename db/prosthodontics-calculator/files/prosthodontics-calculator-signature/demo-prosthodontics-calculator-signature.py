"""Demo program for the Prosthodontics Calculator Database (prosthodontics-calculator-signature).
Run: python3 demo-prosthodontics-calculator-signature.py
The calculator computes from the numbers given.
"""
# prosthodontics-calculator-signature record 1: What A Prosthodontics Calculator Is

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
    abut = inp.get("abutments")
    pont = inp.get("pontics")
    span = inp.get("span_mm")
    load = inp.get("load_n")
    if not _is_whole(abut) or abut < 1 or abut > 10:
        return {"error": "The abutments must be a whole number from one to ten."}
    if not _is_whole(pont) or pont < 0 or pont > 10:
        return {"error": "The pontics must be a whole number from zero to ten."}
    if not _is_num(span) or span <= 0 or span > 100:
        return {"error": "The span must be a number greater than zero and no more than one hundred."}
    if not _is_num(load) or load <= 0 or load > 1000:
        return {"error": "The load must be a number greater than zero and no more than one thousand."}
    units = _r5(abut + pont)
    per_abut = _r5(load / abut)
    support = _r5(abut / units)
    per_mm = _r5(load / span)
    return {"abutments": int(abut), "pontics": int(pont), "span_mm": span,
            "load_n": load, "units": units, "load_per_abutment": per_abut,
            "support_ratio": support, "load_per_mm": per_mm}
def _inputs_phrase(inp):
    return f"a bridge of {_fmt(inp.get('abutments'))} abutments and {_fmt(inp.get('pontics'))} pontics over {_fmt(inp.get('span_mm'))} millimetres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The load per abutment is {_fmt(inp.get('load_n'))} over {_fmt(inp.get('abutments'))}, which is {_fmt(res['load_per_abutment'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The units are {_fmt(inp.get('abutments'))} plus {_fmt(inp.get('pontics'))}, which is {_fmt(res['units'])}." , f"The load per abutment is {_fmt(inp.get('load_n'))} over {_fmt(inp.get('abutments'))}, which is {_fmt(res['load_per_abutment'])}." , f"The support ratio is {_fmt(inp.get('abutments'))} over {_fmt(res['units'])}, which is {_fmt(res['support_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the load per abutment the other way: the load per abutment times the abutments is {_fmt(_r5(res['load_per_abutment'] * res['abutments']))}, which is the load." 
def alt_agrees(inp, res):
    return abs(res["load_per_abutment"] * res["abutments"] - res["load_n"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"units {_fmt(res['units'])}", f"load per abutment {_fmt(res['load_per_abutment'])}", f"support ratio {_fmt(res['support_ratio'])}", f"load per millimetre {_fmt(res['load_per_mm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        p = rng.randrange(0, 11)
        if a / (a + p) > 0.6:
            over += 1
    return f'100 seeded bridges: {over} with a support ratio over six tenths and {100 - over} at or under it.'

inputs = {'abutments': 4, 'pontics': 2, 'span_mm': 40, 'load_n': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

