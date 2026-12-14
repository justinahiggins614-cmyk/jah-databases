"""Demo program for the Thermal Management Innovation Calculator Database (thermal-management-innovation-calculator-signature).
Run: python3 demo-thermal-management-innovation-calculator-signature.py
The calculator computes from the numbers given.
"""
# thermal-management-innovation-calculator-signature record 1: What A Thermal Management Innovation Calculator Is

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
    systems = inp.get("systems")
    watts = inp.get("watts")
    fans = inp.get("fans")
    failures = inp.get("failures")
    if not _is_whole(systems) or systems < 2 or systems > 100:
        return {"error": "The system count must be a whole number from two to one hundred."}
    if not _is_whole(watts) or watts < 2 or watts > 100000:
        return {"error": "The watt count must be a whole number from two to one hundred thousand."}
    if not _is_whole(fans) or fans < 2 or fans > 1000:
        return {"error": "The fan count must be a whole number from two to one thousand."}
    if not _is_whole(failures) or failures < 0 or failures > 1000:
        return {"error": "The failure count must be a whole number from zero to one thousand."}
    watts_per_system = _r5(inp.get("watts") / inp.get("systems") if inp.get("systems") > 0 else 0)
    fans_per_system = _r5(inp.get("fans") / inp.get("systems") if inp.get("systems") > 0 else 0)
    failure_rate = _r5(inp.get("failures") / inp.get("systems") * 100 if inp.get("systems") > 0 else 0)
    total_units = _r5(inp.get("systems") + inp.get("watts"))
    return {"systems": systems, "watts": watts, "fans": fans, "failures": failures, "watts_per_system": watts_per_system, "fans_per_system": fans_per_system, "failure_rate": failure_rate, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('systems'))}, {_fmt(inp.get('watts'))}, {_fmt(inp.get('fans'))}, and {_fmt(inp.get('failures'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The watts per system is {_fmt(res['watts_per_system'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The watts per system are the watts over the systems, which is {_fmt(res['watts_per_system'])}." , f"The fans per system are the fans over the systems, which is {_fmt(res['fans_per_system'])}." , f"The failure rate is the failures over the systems, times one hundred, which is {_fmt(res['failure_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the watts per system times the systems gives {_fmt(_r5(res['watts_per_system'] * (inp.get('systems'))))} which is the watt count." 
def alt_agrees(inp, res):
    return abs(_r5(res['watts_per_system'] * (inp.get('systems'))) - (inp.get('watts'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"watts per system {_fmt(res['watts_per_system'])}", f"fans per system {_fmt(res['fans_per_system'])}", f"failure rate {_fmt(res['failure_rate'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'systems': rng.randrange(2, 101), 'watts': rng.randrange(2, 100001), 'fans': rng.randrange(2, 1001), 'failures': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["watts_per_system"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a watts per system above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'systems': 10, 'watts': 10000, 'fans': 20, 'failures': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

