"""Demo program for the Aircraft Maintenance Planning Calculator Database (aircraft-maintenance-planning-calculator-signature).
Run: python3 demo-aircraft-maintenance-planning-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-maintenance-planning-calculator-signature record 1: What An Aircraft Maintenance Planning Calculator Is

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
    hr = inp.get("hours")
    iv = inp.get("interval")
    du = inp.get("duration")
    cs = inp.get("cost")
    if not _is_num(hr) or hr < 0 or hr > 10000:
        return {"error": "The flight hours per year must be a number from zero to ten thousand."}
    if not _is_num(iv) or iv < 0 or iv > 10000:
        return {"error": "The check interval must be a number from zero to ten thousand."}
    if not _is_num(du) or du < 0 or du > 60:
        return {"error": "The check duration must be a number from zero to sixty."}
    if not _is_num(cs) or cs < 0 or cs > 1000000:
        return {"error": "The cost per check must be a number from zero to one million."}
    if iv == 0:
        return {"hours": hr, "interval": iv, "duration": du, "cost": cs,
                "checks": 0, "downtime": 0, "annual_cost": 0}
    checks = _r5(hr / iv)
    downtime = _r5(checks * du)
    annual_cost = _r5(checks * cs)
    return {"hours": hr, "interval": iv, "duration": du, "cost": cs,
            "checks": checks, "downtime": downtime, "annual_cost": annual_cost}
def _inputs_phrase(inp):
    return f"flight hours of {_fmt(inp.get('hours'))} per year, a check interval of {_fmt(inp.get('interval'))}, a check duration of {_fmt(inp.get('duration'))}, and a cost per check of {_fmt(inp.get('cost'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The checks per year are the flight hours per year over the check interval, which is {_fmt(res['checks'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The checks per year are the flight hours per year over the check interval, which is {_fmt(res['checks'])}." , f"The downtime is the checks per year times the check duration, which is {_fmt(res['downtime'])}." , f"The annual cost is the checks per year times the cost per check, which is {_fmt(res['annual_cost'])}." ]
def alt_line(inp, res):
    return f"Check the checks per year the other way: the flight hours per year over the check interval is {_fmt(_r5(inp.get('hours') / inp.get('interval')))}, which is the checks per year." 
def alt_agrees(inp, res):
    return inp["interval"] == 0 or abs(res["checks"] - _r5(inp["hours"] / inp["interval"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"checks per year {_fmt(res['checks'])}", f"downtime in days {_fmt(res['downtime'])}", f"annual cost {_fmt(res['annual_cost'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'hours': 2000, 'interval': 500, 'duration': 5, 'cost': 50000}
    ref = calc_compute(tb)['checks']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'hours': round(rng.uniform(0, 10000), 2), 'interval': round(rng.uniform(0, 10000), 2), 'duration': round(rng.uniform(0, 60), 2), 'cost': round(rng.uniform(0, 1000000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['checks'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a checks per year above the textbook set and {100 - over} give one at or below it.'

inputs = {'hours': 2000, 'interval': 500, 'duration': 5, 'cost': 50000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

