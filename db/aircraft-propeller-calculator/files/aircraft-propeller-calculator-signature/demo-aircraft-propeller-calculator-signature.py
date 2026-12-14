"""Demo program for the Aircraft Propeller Calculator Database (aircraft-propeller-calculator-signature).
Run: python3 demo-aircraft-propeller-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-propeller-calculator-signature record 1: What An Aircraft Propeller Calculator Is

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
    dm = inp.get("diameter")
    rp = inp.get("rpm")
    sp = inp.get("speed")
    pw = inp.get("power")
    if not _is_num(dm) or dm < 0 or dm > 5:
        return {"error": "The propeller diameter must be a number from zero to five."}
    if not _is_num(rp) or rp < 0 or rp > 5000:
        return {"error": "The revolutions per minute must be a number from zero to five thousand."}
    if not _is_num(sp) or sp < 0 or sp > 300:
        return {"error": "The airspeed must be a number from zero to three hundred."}
    if not _is_num(pw) or pw < 0 or pw > 1000:
        return {"error": "The engine power must be a number from zero to one thousand."}
    tip = _r5(math.pi * dm * rp / 60)
    n = rp / 60
    advance = _r5(sp / (n * dm)) if n > 0 and dm > 0 else 0
    thrust = _r5(pw * 1000 * 0.8 / sp) if sp > 0 else 0
    return {"diameter": dm, "rpm": rp, "speed": sp, "power": pw,
            "tip": tip, "advance": advance, "thrust": thrust}
def _inputs_phrase(inp):
    return f"a propeller diameter of {_fmt(inp.get('diameter'))}, revolutions per minute of {_fmt(inp.get('rpm'))}, an airspeed of {_fmt(inp.get('speed'))}, and an engine power of {_fmt(inp.get('power'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tip speed is pi times the diameter times the revolutions per minute over sixty, which is {_fmt(res['tip'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tip speed is pi times the diameter times the revolutions per minute over sixty, which is {_fmt(res['tip'])}." , f"The advance ratio is the airspeed over the revolutions per second times the diameter, which is {_fmt(res['advance'])}." , f"The thrust is the engine power times one thousand times nought point eight over the airspeed, which is {_fmt(res['thrust'])}." ]
def alt_line(inp, res):
    return f"Check the tip speed the other way: pi times the diameter times the revolutions per minute over sixty is {_fmt(_r5(math.pi * inp.get('diameter') * inp.get('rpm') / 60))}, which is the tip speed." 
def alt_agrees(inp, res):
    return abs(res["tip"] - _r5(math.pi * inp["diameter"] * inp["rpm"] / 60)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tip speed {_fmt(res['tip'])}", f"advance ratio {_fmt(res['advance'])}", f"thrust {_fmt(res['thrust'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'diameter': 2, 'rpm': 2000, 'speed': 80, 'power': 100}
    ref = calc_compute(tb)['tip']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'diameter': round(rng.uniform(0, 5), 2), 'rpm': round(rng.uniform(0, 5000), 2), 'speed': round(rng.uniform(0, 300), 2), 'power': round(rng.uniform(0, 1000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['tip'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a tip speed above the textbook set and {100 - over} give one at or below it.'

inputs = {'diameter': 2, 'rpm': 2000, 'speed': 80, 'power': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

