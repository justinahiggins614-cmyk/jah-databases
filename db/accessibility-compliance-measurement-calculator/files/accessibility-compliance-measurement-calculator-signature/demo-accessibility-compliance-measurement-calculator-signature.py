"""Demo program for the Accessibility Compliance Measurement Calculator Database (accessibility-compliance-measurement-calculator-signature).
Run: python3 demo-accessibility-compliance-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# accessibility-compliance-measurement-calculator-signature record 1: What An Accessibility Compliance Measurement Calculator Is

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
    run = inp.get("ramp_run_ft")
    rise = inp.get("ramp_rise_in")
    door = inp.get("door_width_in")
    rad = inp.get("turning_radius_in")
    if not _is_num(run) or run <= 0 or run > 200:
        return {"error": "The ramp run must be a number greater than zero and no more than two hundred."}
    if not _is_num(rise) or rise <= 0 or rise > 200:
        return {"error": "The ramp rise must be a number greater than zero and no more than two hundred."}
    if not _is_num(door) or door < 10 or door > 100:
        return {"error": "The door width must be a number from ten to one hundred."}
    if not _is_num(rad) or rad < 10 or rad > 200:
        return {"error": "The turning radius must be a number from ten to two hundred."}
    slope = _r5(rise / (run * 12))
    pct = _r5(slope * 100)
    dc = _r5(door - 32)
    tc = _r5(2 * rad - 60)
    comp = (1 if slope <= 1 / 12 else 0) + (1 if door >= 32 else 0) + (1 if 2 * rad >= 60 else 0)
    return {"ramp_run_ft": run, "ramp_rise_in": rise, "door_width_in": door,
            "turning_radius_in": rad, "slope_ratio": slope, "slope_pct": pct,
            "door_clearance_in": dc, "turning_clearance_in": tc,
            "compliant_measures": comp}
def _inputs_phrase(inp):
    return f"a ramp run of {_fmt(inp.get('ramp_run_ft'))} feet with a rise of {_fmt(inp.get('ramp_rise_in'))} inches, a door of {_fmt(inp.get('door_width_in'))} inches, and a turning radius of {_fmt(inp.get('turning_radius_in'))} inches" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The slope ratio is {_fmt(inp.get('ramp_rise_in'))} over twelve times {_fmt(inp.get('ramp_run_ft'))}, which is {_fmt(res['slope_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The slope ratio is {_fmt(inp.get('ramp_rise_in'))} over twelve times {_fmt(inp.get('ramp_run_ft'))}, which is {_fmt(res['slope_ratio'])}." , f"The slope percent is the slope ratio times one hundred, which is {_fmt(res['slope_pct'])}." , f"The door clearance is {_fmt(inp.get('door_width_in'))} minus thirty-two, which is {_fmt(res['door_clearance_in'])}." ]
def alt_line(inp, res):
    return f"Check the slope percent the other way: the slope ratio times one hundred is {_fmt(_r5(res['slope_ratio'] * 100))}, which is the slope percent." 
def alt_agrees(inp, res):
    return abs(res["slope_pct"] - res["slope_ratio"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"slope ratio {_fmt(res['slope_ratio'])}", f"slope percent {_fmt(res['slope_pct'])}", f"door clearance {_fmt(res['door_clearance_in'])}", f"turning clearance {_fmt(res['turning_clearance_in'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        run = rng.randrange(1, 2001) / 10
        rise = rng.randrange(1, 2001) / 10
        if rise / (run * 12) <= 1 / 12:
            over += 1
    return f'100 seeded ramps: {over} with a slope at or under one in twelve and {100 - over} steeper.'

inputs = {'ramp_run_ft': 12, 'ramp_rise_in': 12, 'door_width_in': 36, 'turning_radius_in': 36}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

