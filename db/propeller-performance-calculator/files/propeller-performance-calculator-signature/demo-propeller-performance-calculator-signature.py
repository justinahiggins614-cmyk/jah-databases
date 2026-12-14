"""Demo program for the Propeller Performance Calculator Database (propeller-performance-calculator-signature).
Run: python3 demo-propeller-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# propeller-performance-calculator-signature record 1: What A Propeller Performance Calculator Is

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
    D = inp.get("diameter_m")
    rpm = inp.get("rpm")
    v = inp.get("speed_m_s")
    T = inp.get("thrust_kn")
    if not _is_num(D) or D < 0.1 or D > 20:
        return {"error": "The diameter must be a number from one tenth to twenty."}
    if not _is_whole(rpm) or rpm < 1 or rpm > 5000:
        return {"error": "The revolutions must be a whole number from one to five thousand."}
    if not _is_num(v) or v < 0 or v > 30:
        return {"error": "The speed must be a number from zero to thirty."}
    if not _is_num(T) or T < 0 or T > 10000:
        return {"error": "The thrust must be a number from zero to ten thousand."}
    n = rpm / 60
    tip = _r5(math.pi * D * n)
    J = _r5(v / (n * D))
    power = _r5(T * v)
    slip = _r5((1 - v / (n * D)) * 100)
    return {"diameter_m": D, "rpm": int(rpm), "speed_m_s": v, "thrust_kn": T,
            "tip_speed": tip, "advance_ratio": J, "power_kw": power,
            "slip_pct": slip}
def _inputs_phrase(inp):
    return f"a propeller {_fmt(inp.get('diameter_m'))} wide turning at {_fmt(inp.get('rpm'))} revolutions a minute, pushing {_fmt(inp.get('thrust_kn'))} at {_fmt(inp.get('speed_m_s'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tip speed is pi times the diameter times the revolutions per second, which is {_fmt(res['tip_speed'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tip speed is pi times {_fmt(inp.get('diameter_m'))} times {_fmt(inp.get('rpm'))} over sixty, which is {_fmt(res['tip_speed'])}." , f"The advance ratio is {_fmt(inp.get('speed_m_s'))} over {_fmt(inp.get('rpm'))} over sixty times {_fmt(inp.get('diameter_m'))}, which is {_fmt(res['advance_ratio'])}." , f"The power is {_fmt(inp.get('thrust_kn'))} times {_fmt(inp.get('speed_m_s'))}, which is {_fmt(res['power_kw'])}." ]
def alt_line(inp, res):
    return f"Check the slip the other way: one minus the advance ratio times one hundred is {_fmt(_r5((1 - res['advance_ratio']) * 100))}, which is the slip." 
def alt_agrees(inp, res):
    return abs(res["slip_pct"] - (1 - res["advance_ratio"]) * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tip speed {_fmt(res['tip_speed'])}", f"advance ratio {_fmt(res['advance_ratio'])}", f"power {_fmt(res['power_kw'])}", f"slip {_fmt(res['slip_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        T = rng.randrange(0, 100001) / 10
        v = rng.randrange(0, 301) / 10
        if T * v > 10000:
            over += 1
    return f'100 seeded propellers: {over} with power over ten thousand and {100 - over} at or under it.'

inputs = {'diameter_m': 5, 'rpm': 120, 'speed_m_s': 10, 'thrust_kn': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

