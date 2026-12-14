"""Demo program for the Bio-inspired Robotics Calculator Database (bio-inspired-robotics-calculator-signature).
Run: python3 demo-bio-inspired-robotics-calculator-signature.py
The calculator computes from the numbers given.
"""
# bio-inspired-robotics-calculator-signature record 1: What A Bio-inspired Robotics Calculator Is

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
    sensors = inp.get("sensors")
    actuators = inp.get("actuators")
    tasks = inp.get("tasks")
    if not _is_whole(robots) or robots < 2 or robots > 1000:
        return {"error": "The robot count must be a whole number from two to one thousand."}
    if not _is_whole(sensors) or sensors < 2 or sensors > 100000:
        return {"error": "The sensor count must be a whole number from two to one hundred thousand."}
    if not _is_whole(actuators) or actuators < 2 or actuators > 10000:
        return {"error": "The actuator count must be a whole number from two to ten thousand."}
    if not _is_whole(tasks) or tasks < 2 or tasks > 1000:
        return {"error": "The task count must be a whole number from two to one thousand."}
    sensors_per_robot = _r5(inp.get("sensors") / inp.get("robots") if inp.get("robots") > 0 else 0)
    actuators_per_robot = _r5(inp.get("actuators") / inp.get("robots") if inp.get("robots") > 0 else 0)
    tasks_per_robot = _r5(inp.get("tasks") / inp.get("robots") if inp.get("robots") > 0 else 0)
    total_parts = _r5(inp.get("sensors") + inp.get("actuators"))
    return {"robots": robots, "sensors": sensors, "actuators": actuators, "tasks": tasks, "sensors_per_robot": sensors_per_robot, "actuators_per_robot": actuators_per_robot, "tasks_per_robot": tasks_per_robot, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('robots'))}, {_fmt(inp.get('sensors'))}, {_fmt(inp.get('actuators'))}, and {_fmt(inp.get('tasks'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sensors per robot is {_fmt(res['sensors_per_robot'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sensors per robot are the sensors over the robots, which is {_fmt(res['sensors_per_robot'])}." , f"The actuators per robot are the actuators over the robots, which is {_fmt(res['actuators_per_robot'])}." , f"The tasks per robot are the tasks over the robots, which is {_fmt(res['tasks_per_robot'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the sensors per robot times the robots gives {_fmt(_r5(res['sensors_per_robot'] * (inp.get('robots'))))} which is the sensor count." 
def alt_agrees(inp, res):
    return abs(_r5(res['sensors_per_robot'] * (inp.get('robots'))) - (inp.get('sensors'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sensors per robot {_fmt(res['sensors_per_robot'])}", f"actuators per robot {_fmt(res['actuators_per_robot'])}", f"tasks per robot {_fmt(res['tasks_per_robot'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'robots': rng.randrange(2, 1001), 'sensors': rng.randrange(2, 100001), 'actuators': rng.randrange(2, 10001), 'tasks': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["sensors_per_robot"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a sensors per robot above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'robots': 10, 'sensors': 200, 'actuators': 100, 'tasks': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

