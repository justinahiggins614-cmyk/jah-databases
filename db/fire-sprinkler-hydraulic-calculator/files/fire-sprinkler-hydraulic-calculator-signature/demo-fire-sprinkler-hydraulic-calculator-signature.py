"""Demo program for the Fire Sprinkler Hydraulic Calculator Database (fire-sprinkler-hydraulic-calculator-signature).
Run: python3 demo-fire-sprinkler-hydraulic-calculator-signature.py
The calculator computes from the numbers given.
"""
# fire-sprinkler-hydraulic-calculator-signature record 1: What A Fire Sprinkler Hydraulic Calculator Is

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
    q = inp.get("flow_gpm")
    c = inp.get("c_factor")
    d = inp.get("diameter_in")
    L = inp.get("length_ft")
    if not _is_num(q) or q < 10 or q > 1000:
        return {"error": "The flow must be a number from ten to one thousand."}
    if not _is_num(c) or c < 40 or c > 160:
        return {"error": "The factor must be a number from forty to one hundred sixty."}
    if not _is_num(d) or d < 0.5 or d > 12:
        return {"error": "The diameter must be a number from five tenths to twelve."}
    if not _is_num(L) or L < 10 or L > 1000:
        return {"error": "The length must be a number from ten to one thousand."}
    p = _r5(4.52 * q ** 1.85 / (c ** 1.85 * d ** 4.87))
    total = _r5(p * L / 100)
    v = _r5(0.408 * q / (d * d))
    head = _r5(total * 2.31)
    return {"flow_gpm": q, "c_factor": c, "diameter_in": d, "length_ft": L,
            "pressure_loss_psi_per_100ft": p, "total_loss_psi": total,
            "velocity_fps": v, "head_ft": head}
def _inputs_phrase(inp):
    return f"a flow of {_fmt(inp.get('flow_gpm'))} gallons per minute, a factor of {_fmt(inp.get('c_factor'))}, a diameter of {_fmt(inp.get('diameter_in'))} inches, and a length of {_fmt(inp.get('length_ft'))} feet" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pressure loss is {_fmt(res['pressure_loss_psi_per_100ft'])} psi per hundred feet." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pressure loss per hundred feet is four point five two times the flow to the one point eight five over the factor to the one point eight five times the diameter to the four point eight seven, which is {_fmt(res['pressure_loss_psi_per_100ft'])} psi." , f"The total loss is the loss per hundred feet times the length over one hundred, which is {_fmt(res['total_loss_psi'])} psi." , f"The velocity is {_fmt(res['velocity_fps'])} feet per second, and the head is {_fmt(res['head_ft'])} feet." ]
def alt_line(inp, res):
    return f"Check the total loss the other way: the loss per hundred feet times the length over one hundred is {_fmt(_r5(res['pressure_loss_psi_per_100ft'] * inp.get('length_ft') / 100))}, which is the total loss." 
def alt_agrees(inp, res):
    return abs(res["total_loss_psi"] - res["pressure_loss_psi_per_100ft"] * inp.get("length_ft") / 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pressure loss {_fmt(res['pressure_loss_psi_per_100ft'])}", f"total loss {_fmt(res['total_loss_psi'])}", f"velocity {_fmt(res['velocity_fps'])}", f"head {_fmt(res['head_ft'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        q = rng.randrange(10, 1001)
        c = rng.randrange(40, 161)
        d = rng.randrange(5, 121) / 10
        L = rng.randrange(10, 1001)
        v = 0.408 * q / (d * d)
        if v > 10:
            over += 1
    return f'100 seeded sprinklers: {over} run faster than ten feet per second and {100 - over} run slower.'

inputs = {'flow_gpm': 100, 'c_factor': 80, 'diameter_in': 2, 'length_ft': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

