"""Demo program for the Space Elevator Feasibility Calculator Database (space-elevator-feasibility-calculator-signature).
Run: python3 demo-space-elevator-feasibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# space-elevator-feasibility-calculator-signature record 1: What A Space Elevator Feasibility Calculator Is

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
    segments = inp.get("segments")
    cables = inp.get("cables")
    climbers = inp.get("climbers")
    payload = inp.get("payload")
    if not _is_whole(segments) or segments < 2 or segments > 10000:
        return {"error": "The segment count must be a whole number from two to ten thousand."}
    if not _is_whole(cables) or cables < 2 or cables > 1000:
        return {"error": "The cable count must be a whole number from two to one thousand."}
    if not _is_whole(climbers) or climbers < 2 or climbers > 1000:
        return {"error": "The climber count must be a whole number from two to one thousand."}
    if not _is_whole(payload) or payload < 2 or payload > 1000000:
        return {"error": "The payload count must be a whole number from two to one million."}
    payload_per_climber = _r5(inp.get("payload") / inp.get("climbers") if inp.get("climbers") > 0 else 0)
    climbers_per_cable = _r5(inp.get("climbers") / inp.get("cables") if inp.get("cables") > 0 else 0)
    segments_per_cable = _r5(inp.get("segments") / inp.get("cables") if inp.get("cables") > 0 else 0)
    total_lift = _r5(inp.get("payload") + inp.get("climbers"))
    return {"segments": segments, "cables": cables, "climbers": climbers, "payload": payload, "payload_per_climber": payload_per_climber, "climbers_per_cable": climbers_per_cable, "segments_per_cable": segments_per_cable, "total_lift": total_lift}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('segments'))}, {_fmt(inp.get('cables'))}, {_fmt(inp.get('climbers'))}, and {_fmt(inp.get('payload'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The payload per climber is {_fmt(res['payload_per_climber'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The payload per climber are the payload over the climbers, which is {_fmt(res['payload_per_climber'])}." , f"The climbers per cable are the climbers over the cables, which is {_fmt(res['climbers_per_cable'])}." , f"The segments per cable are the segments over the cables, which is {_fmt(res['segments_per_cable'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the payload per climber times the climbers gives {_fmt(_r5(res['payload_per_climber'] * (inp.get('climbers'))))} which is the payload count." 
def alt_agrees(inp, res):
    return abs(_r5(res['payload_per_climber'] * (inp.get('climbers'))) - (inp.get('payload'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"payload per climber {_fmt(res['payload_per_climber'])}", f"climbers per cable {_fmt(res['climbers_per_cable'])}", f"segments per cable {_fmt(res['segments_per_cable'])}", f"total lift {_fmt(res['total_lift'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'segments': rng.randrange(2, 10001), 'cables': rng.randrange(2, 1001), 'climbers': rng.randrange(2, 1001), 'payload': rng.randrange(2, 1000001)}
        res = calc_compute(vs)
        if "error" not in res and res["payload_per_climber"] > 25.0:
            over += 1
    return f'100 seeded sets: {over} have a payload per climber above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'segments': 20, 'cables': 10, 'climbers': 40, 'payload': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

