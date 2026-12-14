"""Demo program for the Airspace Capacity Calculator Database (airspace-capacity-calculator-signature).
Run: python3 demo-airspace-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# airspace-capacity-calculator-signature record 1: What An Airspace Capacity Calculator Is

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
    vo = inp.get("volume")
    sp = inp.get("separation")
    sd = inp.get("speed")
    wn = inp.get("window")
    if not _is_num(vo) or vo < 0 or vo > 100000:
        return {"error": "The sector volume must be a number from zero to one hundred thousand."}
    if not _is_num(sp) or sp < 0 or sp > 100:
        return {"error": "The separation must be a number from zero to one hundred."}
    if not _is_num(sd) or sd < 0 or sd > 2000:
        return {"error": "The speed must be a number from zero to two thousand."}
    if not _is_num(wn) or wn < 0 or wn > 24:
        return {"error": "The time window must be a number from zero to twenty-four."}
    if sp == 0 or wn == 0:
        return {"volume": vo, "separation": sp, "speed": sd, "window": wn,
                "capacity": 0, "flow_rate": 0, "spacing": 0}
    capacity = _r5(vo / (sp * sp * sp))
    flow_rate = _r5(capacity / wn)
    spacing = _r5(sp / sd * 60) if sd > 0 else 0
    return {"volume": vo, "separation": sp, "speed": sd, "window": wn,
            "capacity": capacity, "flow_rate": flow_rate, "spacing": spacing}
def _inputs_phrase(inp):
    return f"a sector volume of {_fmt(inp.get('volume'))}, a separation of {_fmt(inp.get('separation'))}, a speed of {_fmt(inp.get('speed'))}, and a time window of {_fmt(inp.get('window'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The capacity is the sector volume over the separation cubed, which is {_fmt(res['capacity'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The capacity is the sector volume over the separation cubed, which is {_fmt(res['capacity'])}." , f"The flow rate is the capacity over the time window, which is {_fmt(res['flow_rate'])}." , f"The spacing is the separation over the speed times sixty, which is {_fmt(res['spacing'])}." ]
def alt_line(inp, res):
    return f"Check the flow rate the other way: the capacity over the time window is {_fmt(_r5(res['capacity'] / inp.get('window')))}, which is the flow rate." 
def alt_agrees(inp, res):
    return inp["window"] == 0 or abs(res["flow_rate"] - _r5(res["capacity"] / inp["window"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"capacity {_fmt(res['capacity'])}", f"flow rate {_fmt(res['flow_rate'])}", f"spacing in minutes {_fmt(res['spacing'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'volume': 10000, 'separation': 10, 'speed': 800, 'window': 1}
    ref = calc_compute(tb)['capacity']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'volume': round(rng.uniform(0, 100000), 2), 'separation': round(rng.uniform(0, 100), 2), 'speed': round(rng.uniform(0, 2000), 2), 'window': round(rng.uniform(0, 24), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['capacity'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a capacity above the textbook set and {100 - over} give one at or below it.'

inputs = {'volume': 10000, 'separation': 10, 'speed': 800, 'window': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

