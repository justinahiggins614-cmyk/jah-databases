"""Demo program for the Sensitivity Analysis Calculator Database (sensitivity-analysis-calculator-signature).
Run: python3 demo-sensitivity-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# sensitivity-analysis-calculator-signature record 1: What A Sensitivity Analysis Calculator Is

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
    b = inp.get("base_output")
    p = inp.get("perturbed_output")
    i = inp.get("base_input")
    j = inp.get("perturbed_input")
    if not _is_num(b) or b < -1000000 or b > 1000000:
        return {"error": "The base output must be a number from negative one million to one million."}
    if not _is_num(p) or p < -1000000 or p > 1000000:
        return {"error": "The perturbed output must be a number from negative one million to one million."}
    if not _is_num(i) or i <= 0 or i > 1000000:
        return {"error": "The base input must be a number greater than zero and no more than one million."}
    if not _is_num(j) or j <= 0 or j > 1000000:
        return {"error": "The perturbed input must be a number greater than zero and no more than one million."}
    if j == i:
        return {"error": "The perturbed input must differ from the base input."}
    oc = _r5(p - b)
    ic = _r5(j - i)
    sens = _r5((p - b) / (j - i))
    elast = _r5(sens * (i / b)) if b != 0 else 0.0
    return {"base_output": b, "perturbed_output": p,
            "base_input": i, "perturbed_input": j,
            "output_change": oc, "input_change": ic,
            "sensitivity": sens, "elasticity": elast}
def _inputs_phrase(inp):
    return f"a sensitivity analysis of base output {_fmt(inp.get('base_output'))} and base input {_fmt(inp.get('base_input'))} against perturbed output {_fmt(inp.get('perturbed_output'))} and perturbed input {_fmt(inp.get('perturbed_input'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The output change is {_fmt(inp.get('perturbed_output'))} minus {_fmt(inp.get('base_output'))}, which is {_fmt(res['output_change'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The output change is {_fmt(inp.get('perturbed_output'))} minus {_fmt(inp.get('base_output'))}, which is {_fmt(res['output_change'])}." , f"The input change is {_fmt(inp.get('perturbed_input'))} minus {_fmt(inp.get('base_input'))}, which is {_fmt(res['input_change'])}." , f"The sensitivity is {_fmt(res['output_change'])} over {_fmt(res['input_change'])}, which is {_fmt(res['sensitivity'])}." ]
def alt_line(inp, res):
    return f"Check the sensitivity the other way: the sensitivity times the input change is {_fmt(_r5(res['sensitivity'] * res['input_change']))}, which is the output change." 
def alt_agrees(inp, res):
    return abs(_r5(res["sensitivity"] * res["input_change"]) - res["output_change"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"output change {_fmt(res['output_change'])}", f"input change {_fmt(res['input_change'])}", f"sensitivity {_fmt(res['sensitivity'])}", f"elasticity {_fmt(res['elasticity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(1, 100000001) / 100
        p = rng.randrange(0, 100000001) / 100
        if p > b:
            over += 1
    return f'100 seeded analyses: {over} with a perturbed output over the base and {100 - over} at or under it.'

inputs = {'base_output': 100, 'perturbed_output': 110, 'base_input': 10, 'perturbed_input': 11}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

