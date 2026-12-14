"""Demo program for the Compressor Performance Calculator Database (compressor-performance-calculator-signature).
Run: python3 demo-compressor-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# compressor-performance-calculator-signature record 1: What A Compressor Performance Calculator Is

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
    p1 = inp.get("p1")
    rt = inp.get("ratio")
    t1 = inp.get("t1")
    fl = inp.get("flow")
    if not _is_num(p1) or p1 < 0 or p1 > 1000:
        return {"error": "The inlet pressure must be a number from zero to one thousand."}
    if not _is_num(rt) or rt < 0 or rt > 40:
        return {"error": "The pressure ratio must be a number from zero to forty."}
    if not _is_num(t1) or t1 < 0 or t1 > 1500:
        return {"error": "The inlet temperature must be a number from zero to one thousand five hundred."}
    if not _is_num(fl) or fl < 0 or fl > 1000:
        return {"error": "The mass flow must be a number from zero to one thousand."}
    if rt == 0:
        return {"p1": p1, "ratio": rt, "t1": t1, "flow": fl,
                "exit_pressure": 0, "exit_temp": 0, "power": 0}
    p2 = _r5(p1 * rt)
    t2 = _r5(t1 * (rt ** 0.286))
    power = _r5(fl * 1.005 * (t2 - t1))
    return {"p1": p1, "ratio": rt, "t1": t1, "flow": fl,
            "exit_pressure": p2, "exit_temp": t2, "power": power}
def _inputs_phrase(inp):
    return f"an inlet pressure of {_fmt(inp.get('p1'))}, a pressure ratio of {_fmt(inp.get('ratio'))}, an inlet temperature of {_fmt(inp.get('t1'))}, and a mass flow of {_fmt(inp.get('flow'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The exit pressure is the inlet pressure times the pressure ratio, which is {_fmt(res['exit_pressure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The exit pressure is the inlet pressure times the pressure ratio, which is {_fmt(res['exit_pressure'])}." , f"The exit temperature is the inlet temperature times the pressure ratio to the Brayton exponent, which is {_fmt(res['exit_temp'])}." , f"The compressor power is the mass flow times one point nought nought five times the temperature rise, which is {_fmt(res['power'])}." ]
def alt_line(inp, res):
    return f"Check the exit pressure the other way: the inlet pressure times the pressure ratio is {_fmt(_r5(inp.get('p1') * inp.get('ratio')))}, which is the exit pressure." 
def alt_agrees(inp, res):
    return abs(res["exit_pressure"] - _r5(inp["p1"] * inp["ratio"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"exit pressure {_fmt(res['exit_pressure'])}", f"exit temperature {_fmt(res['exit_temp'])}", f"compressor power {_fmt(res['power'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'p1': 101.325, 'ratio': 10, 't1': 288, 'flow': 50}
    ref = calc_compute(tb)['exit_pressure']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'p1': round(rng.uniform(0, 1000), 2), 'ratio': round(rng.uniform(0, 40), 2), 't1': round(rng.uniform(0, 1500), 2), 'flow': round(rng.uniform(0, 1000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['exit_pressure'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a exit pressure above the textbook set and {100 - over} give one at or below it.'

inputs = {'p1': 101.325, 'ratio': 10, 't1': 288, 'flow': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

