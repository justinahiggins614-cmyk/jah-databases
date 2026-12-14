"""Demo program for the Self-Repairing Infrastructure Calculator Database (self-repairing-infrastructure-calculator-signature).
Run: python3 demo-self-repairing-infrastructure-calculator-signature.py
The calculator computes from the numbers given.
"""
# self-repairing-infrastructure-calculator-signature record 1: What A Self-Repairing Infrastructure Calculator Is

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
    bridges = inp.get("bridges")
    cracks = inp.get("cracks")
    repairs = inp.get("repairs")
    sensors = inp.get("sensors")
    if not _is_whole(bridges) or bridges < 2 or bridges > 100:
        return {"error": "The bridge count must be a whole number from two to one hundred."}
    if not _is_whole(cracks) or cracks < 2 or cracks > 10000:
        return {"error": "The crack count must be a whole number from two to ten thousand."}
    if not _is_whole(repairs) or repairs < 0 or repairs > 10000:
        return {"error": "The repair count must be a whole number from zero to ten thousand."}
    if not _is_whole(sensors) or sensors < 0 or sensors > 100000:
        return {"error": "The sensor count must be a whole number from zero to one hundred thousand."}
    cracks_per_bridge = _r5(inp.get("cracks") / inp.get("bridges") if inp.get("bridges") > 0 else 0)
    repairs_per_crack = _r5(inp.get("repairs") / inp.get("cracks") if inp.get("cracks") > 0 else 0)
    sensors_per_bridge = _r5(inp.get("sensors") / inp.get("bridges") if inp.get("bridges") > 0 else 0)
    total_items = _r5(inp.get("bridges") + inp.get("cracks"))
    return {"bridges": bridges, "cracks": cracks, "repairs": repairs, "sensors": sensors, "cracks_per_bridge": cracks_per_bridge, "repairs_per_crack": repairs_per_crack, "sensors_per_bridge": sensors_per_bridge, "total_items": total_items}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('bridges'))}, {_fmt(inp.get('cracks'))}, {_fmt(inp.get('repairs'))}, and {_fmt(inp.get('sensors'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cracks per bridge is {_fmt(res['cracks_per_bridge'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cracks per bridge are the cracks over the bridges, which is {_fmt(res['cracks_per_bridge'])}." , f"The repairs per crack are the repairs over the cracks, which is {_fmt(res['repairs_per_crack'])}." , f"The sensors per bridge are the sensors over the bridges, which is {_fmt(res['sensors_per_bridge'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the cracks per bridge times the bridges gives {_fmt(_r5(res['cracks_per_bridge'] * (inp.get('bridges'))))} which is the crack count." 
def alt_agrees(inp, res):
    return abs(_r5(res['cracks_per_bridge'] * (inp.get('bridges'))) - (inp.get('cracks'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cracks per bridge {_fmt(res['cracks_per_bridge'])}", f"repairs per crack {_fmt(res['repairs_per_crack'])}", f"sensors per bridge {_fmt(res['sensors_per_bridge'])}", f"total items {_fmt(res['total_items'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'bridges': rng.randrange(2, 101), 'cracks': rng.randrange(2, 10001), 'repairs': rng.randrange(0, 10001), 'sensors': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["cracks_per_bridge"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a cracks per bridge above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'bridges': 10, 'cracks': 1000, 'repairs': 800, 'sensors': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

