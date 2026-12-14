"""Demo program for the Gas Turbine Performance Calculator Database (gas-turbine-performance-calculator-signature).
Run: python3 demo-gas-turbine-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# gas-turbine-performance-calculator-signature record 1: What A Gas Turbine Performance Calculator Is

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
    fl = inp.get("flow")
    lv = inp.get("lhv")
    pw = inp.get("power")
    if not _is_num(fl) or fl < 0 or fl > 100:
        return {"error": "The fuel flow must be a number from zero to one hundred."}
    if not _is_num(lv) or lv < 0 or lv > 100:
        return {"error": "The heating value must be a number from zero to one hundred."}
    if not _is_num(pw) or pw < 0 or pw > 500:
        return {"error": "The power output must be a number from zero to five hundred."}
    heat = _r5(fl * lv)
    if heat == 0 or pw == 0:
        return {"flow": fl, "lhv": lv, "power": pw,
                "heat": heat, "efficiency": 0, "sfc": 0}
    eff = _r5(pw / heat * 100)
    sfc = _r5(fl * 3600 / pw)
    return {"flow": fl, "lhv": lv, "power": pw,
            "heat": heat, "efficiency": eff, "sfc": sfc}
def _inputs_phrase(inp):
    return f"a fuel flow of {_fmt(inp.get('flow'))}, a heating value of {_fmt(inp.get('lhv'))}, and a power output of {_fmt(inp.get('power'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The heat input is the fuel flow times the heating value, which is {_fmt(res['heat'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The heat input is the fuel flow times the heating value, which is {_fmt(res['heat'])}." , f"The efficiency is the power output over the heat input times one hundred, which is {_fmt(res['efficiency'])}." , f"The specific fuel consumption is the fuel flow times the seconds in an hour over the power output, which is {_fmt(res['sfc'])}." ]
def alt_line(inp, res):
    return f"Check the heat input the other way: the fuel flow times the heating value is {_fmt(_r5(inp.get('flow') * inp.get('lhv')))}, which is the heat input." 
def alt_agrees(inp, res):
    return abs(res["heat"] - _r5(inp["flow"] * inp["lhv"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"heat input {_fmt(res['heat'])}", f"efficiency {_fmt(res['efficiency'])}", f"specific fuel consumption {_fmt(res['sfc'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'flow': 2, 'lhv': 43, 'power': 50}
    ref = calc_compute(tb)['heat']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'flow': round(rng.uniform(0, 100), 2), 'lhv': round(rng.uniform(0, 100), 2), 'power': round(rng.uniform(0, 500), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['heat'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a heat input above the textbook set and {100 - over} give one at or below it.'

inputs = {'flow': 2, 'lhv': 43, 'power': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

