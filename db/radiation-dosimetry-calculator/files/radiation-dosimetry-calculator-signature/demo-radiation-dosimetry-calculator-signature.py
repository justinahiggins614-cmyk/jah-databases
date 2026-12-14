"""Demo program for the Radiation Dosimetry Calculator Database (radiation-dosimetry-calculator-signature).
Run: python3 demo-radiation-dosimetry-calculator-signature.py
The calculator computes from the numbers given.
"""
# radiation-dosimetry-calculator-signature record 1: What A Radiation Dosimetry Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    rate = inp.get("dose_rate")
    t = inp.get("time_h")
    dist = inp.get("distance_m")
    ref = inp.get("reference_distance_m")
    sh = inp.get("shielding")
    if not _is_num(rate) or rate <= 0 or rate > 10000:
        return {"error": "The dose rate must be a number greater than zero and no more than ten thousand."}
    if not _is_num(t) or t <= 0 or t > 100:
        return {"error": "The time must be a number greater than zero and no more than one hundred."}
    if not _is_num(dist) or dist <= 0 or dist > 100:
        return {"error": "The distance must be a number greater than zero and no more than one hundred."}
    if not _is_num(ref) or ref <= 0 or ref > 100:
        return {"error": "The reference distance must be a number greater than zero and no more than one hundred."}
    if not _is_num(sh) or sh < 0 or sh > 1:
        return {"error": "The shielding must be a number from zero to one."}
    total = _r5(rate * t)
    rad = _r5(rate * (ref / dist) ** 2)
    shr = _r5(rad * (1 - sh))
    adj = _r5(shr * t)
    return {"dose_rate": rate, "time_h": t, "distance_m": dist,
            "reference_distance_m": ref, "shielding": sh,
            "total_dose_mgy": total, "dose_rate_at_distance": rad,
            "shielded_rate": shr, "adjusted_dose_mgy": adj}
def _inputs_phrase(inp):
    return f"a dose rate of {_fmt(inp.get('dose_rate'))} over {_fmt(inp.get('time_h'))} hours at {_fmt(inp.get('distance_m'))} metres, reference {_fmt(inp.get('reference_distance_m'))} metres, shielding {_fmt(inp.get('shielding'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total dose is {_fmt(inp.get('dose_rate'))} times {_fmt(inp.get('time_h'))}, which is {_fmt(res['total_dose_mgy'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total dose is {_fmt(inp.get('dose_rate'))} times {_fmt(inp.get('time_h'))}, which is {_fmt(res['total_dose_mgy'])}." , f"The dose rate at distance is {_fmt(inp.get('dose_rate'))} times {_fmt(inp.get('reference_distance_m'))} over {_fmt(inp.get('distance_m'))} squared, which is {_fmt(res['dose_rate_at_distance'])}." , f"The shielded rate is {_fmt(res['dose_rate_at_distance'])} times one minus {_fmt(inp.get('shielding'))}, which is {_fmt(res['shielded_rate'])}." ]
def alt_line(inp, res):
    return f"Check the adjusted dose the other way: the shielded rate times the time is {_fmt(_r5(res['shielded_rate'] * res['time_h']))}, which is the adjusted dose." 
def alt_agrees(inp, res):
    return abs(res["shielded_rate"] * res["time_h"] - res["adjusted_dose_mgy"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total dose {_fmt(res['total_dose_mgy'])}", f"dose rate at distance {_fmt(res['dose_rate_at_distance'])}", f"shielded rate {_fmt(res['shielded_rate'])}", f"adjusted dose {_fmt(res['adjusted_dose_mgy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rate = rng.randrange(1, 1000001) / 100
        t = rng.randrange(1, 10001) / 100
        if rate * t > 100:
            over += 1
    return f'100 seeded exposures: {over} with a total dose over one hundred and {100 - over} at or under it.'

inputs = {'dose_rate': 10, 'time_h': 2, 'distance_m': 2, 'reference_distance_m': 1, 'shielding': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

