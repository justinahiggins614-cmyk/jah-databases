"""Demo program for the Non-Newtonian Fluid Calculator Database (non-newtonian-fluid-calculator-signature).
Run: python3 demo-non-newtonian-fluid-calculator-signature.py
The calculator computes from the numbers given.
"""
# non-newtonian-fluid-calculator-signature record 1: What A Non-Newtonian Fluid Calculator Is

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
    consistency = inp.get("consistency")
    flow_index = inp.get("flow_index")
    shear_rate = inp.get("shear_rate")
    if not _is_num(consistency) or consistency < 0.1 or consistency > 100:
        return {"error": "The consistency must be a number in its working range."}
    if not _is_num(flow_index) or flow_index < 0.1 or flow_index > 2:
        return {"error": "The flow index must be a number in its working range."}
    if not _is_num(shear_rate) or shear_rate < 0.1 or shear_rate > 1000:
        return {"error": "The shear rate must be a number in its working range."}
    viscosity = _r5(consistency * pow(shear_rate, flow_index - 1))
    stress = _r5(viscosity * shear_rate)
    apparent = _r5(viscosity)
    power_law = _r5(consistency * pow(shear_rate, flow_index))
    return {"consistency": consistency, "flow_index": flow_index, "shear_rate": shear_rate, "viscosity": viscosity, "stress": stress, "apparent": apparent, "power_law": power_law}
def _inputs_phrase(inp):
    return f"a non-Newtonian fluid of {_fmt(inp.get('consistency'))} units, {_fmt(inp.get('flow_index'))} units and {_fmt(inp.get('shear_rate'))} per second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The power law value from these inputs is {_fmt(res['power_law'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The viscosity is {_fmt(inp.get('consistency'))} times {_fmt(inp.get('shear_rate'))} to the {_fmt(inp.get('flow_index'))} minus one, which is {_fmt(res['viscosity'])}." , f"The stress is {_fmt(res['viscosity'])} times {_fmt(inp.get('shear_rate'))}, which is {_fmt(res['stress'])}." , f"The power law value is {_fmt(inp.get('consistency'))} times {_fmt(inp.get('shear_rate'))} to the {_fmt(inp.get('flow_index'))}, which is {_fmt(res['power_law'])}." ]
def alt_line(inp, res):
    return f"Check the power law value the other way: {_fmt(_r5(res['consistency'] * pow(res['shear_rate'], res['flow_index'])))} from the rounded measures, which is the power law value." 
def alt_agrees(inp, res):
    return abs(res["power_law"] - _r5(res['consistency'] * pow(res['shear_rate'], res['flow_index']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"viscosity {_fmt(res['viscosity'])}", f"stress {_fmt(res['stress'])}", f"apparent viscosity {_fmt(res['apparent'])}", f"power law value {_fmt(res['power_law'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 10001) / 100
        v1 = rng.randrange(10, 201) / 100
        v2 = rng.randrange(10, 100001) / 100
        r = calc_compute({"consistency": v0, "flow_index": v1, "shear_rate": v2})
        if 'viscosity' in r and r['viscosity'] > 0.1:
            over += 1
    return f'100 seeded non newtonian fluid calculators: {over} with a viscosity over one tenth and {100 - over} at or under it.'

inputs = {'consistency': 2, 'flow_index': 0.5, 'shear_rate': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

