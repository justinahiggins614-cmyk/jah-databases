"""Demo program for the Advanced Robotics Morphology Generator Database (advanced-robotics-morphology-generator-signature).
Run: python3 demo-advanced-robotics-morphology-generator-signature.py
The calculator computes from the numbers given.
"""
# advanced-robotics-morphology-generator-signature record 1: What An Advanced Robotics Morphology Generator Is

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
    robots = inp.get("robots")
    limbs = inp.get("limbs")
    joints = inp.get("joints")
    sensors = inp.get("sensors")
    if not _is_whole(robots) or robots < 2 or robots > 100:
        return {"error": "The robot count must be a whole number from two to one hundred."}
    if not _is_whole(limbs) or limbs < 2 or limbs > 1000:
        return {"error": "The limb count must be a whole number from two to one thousand."}
    if not _is_whole(joints) or joints < 0 or joints > 10000:
        return {"error": "The joint count must be a whole number from zero to ten thousand."}
    if not _is_whole(sensors) or sensors < 0 or sensors > 100000:
        return {"error": "The sensor count must be a whole number from zero to one hundred thousand."}
    limbs_per_robot = _r5(inp.get("limbs") / inp.get("robots") if inp.get("robots") > 0 else 0)
    joints_per_limb = _r5(inp.get("joints") / inp.get("limbs") if inp.get("limbs") > 0 else 0)
    sensors_per_robot = _r5(inp.get("sensors") / inp.get("robots") if inp.get("robots") > 0 else 0)
    total_parts = _r5(inp.get("robots") + inp.get("limbs"))
    return {"robots": robots, "limbs": limbs, "joints": joints, "sensors": sensors, "limbs_per_robot": limbs_per_robot, "joints_per_limb": joints_per_limb, "sensors_per_robot": sensors_per_robot, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('robots'))}, {_fmt(inp.get('limbs'))}, {_fmt(inp.get('joints'))}, and {_fmt(inp.get('sensors'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The limbs per robot is {_fmt(res['limbs_per_robot'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The limbs per robot are the limbs over the robots, which is {_fmt(res['limbs_per_robot'])}." , f"The joints per limb are the joints over the limbs, which is {_fmt(res['joints_per_limb'])}." , f"The sensors per robot are the sensors over the robots, which is {_fmt(res['sensors_per_robot'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the limbs per robot times the robots gives {_fmt(_r5(res['limbs_per_robot'] * (inp.get('robots'))))} which is the limb count." 
def alt_agrees(inp, res):
    return abs(_r5(res['limbs_per_robot'] * (inp.get('robots'))) - (inp.get('limbs'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"limbs per robot {_fmt(res['limbs_per_robot'])}", f"joints per limb {_fmt(res['joints_per_limb'])}", f"sensors per robot {_fmt(res['sensors_per_robot'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'robots': rng.randrange(2, 101), 'limbs': rng.randrange(2, 1001), 'joints': rng.randrange(0, 10001), 'sensors': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["limbs_per_robot"] > 4.0:
            over += 1
    return f'100 seeded sets: {over} have a limbs per robot above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'robots': 10, 'limbs': 40, 'joints': 200, 'sensors': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

