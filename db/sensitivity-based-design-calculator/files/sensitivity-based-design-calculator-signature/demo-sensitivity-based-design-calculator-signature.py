"""Demo program for the Sensitivity-Based Design Calculator Database (sensitivity-based-design-calculator-signature).
Run: python3 demo-sensitivity-based-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# sensitivity-based-design-calculator-signature record 1: What A Sensitivity-Based Design Calculator Is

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
    base_input = inp.get("base_input")
    if not _is_num(base_input) or base_input < 0.1 or base_input > 10000:
        return {"error": "The base input must be a number from one tenth to ten thousand."}
    changed_input = inp.get("changed_input")
    if not _is_num(changed_input) or changed_input < 0.1 or changed_input > 10000:
        return {"error": "The changed input must be a number from one tenth to ten thousand."}
    base_output = inp.get("base_output")
    if not _is_num(base_output) or base_output < 0.01 or base_output > 100000:
        return {"error": "The base output must be a number from one hundredth to one hundred thousand."}
    changed_output = inp.get("changed_output")
    if not _is_num(changed_output) or changed_output < 0.01 or changed_output > 100000:
        return {"error": "The changed output must be a number from one hundredth to one hundred thousand."}
    if changed_input == base_input:
        return {"error": "The changed input must differ from the base input."}
    input_change_pct = _r5((changed_input - base_input) / base_input * 100)
    output_change_pct = _r5((changed_output - base_output) / base_output * 100)
    sensitivity = _r5(output_change_pct / input_change_pct) if input_change_pct != 0 else 0.0
    absolute_sensitivity = _r5((changed_output - base_output) / (changed_input - base_input)) if changed_input != base_input else 0.0
    return {"base_input": base_input, "changed_input": changed_input, "base_output": base_output, "changed_output": changed_output, "input_change_pct": input_change_pct, "output_change_pct": output_change_pct, "sensitivity": sensitivity, "absolute_sensitivity": absolute_sensitivity}
def _inputs_phrase(inp):
    return f"a design with a base input of {_fmt(inp.get('base_input'))} moved to {_fmt(inp.get('changed_input'))} and a base output of {_fmt(inp.get('base_output'))} moved to {_fmt(inp.get('changed_output'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sensitivity is the output change over the input change, which is {_fmt(res['sensitivity'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The input change is {_fmt(inp.get('changed_input'))} minus {_fmt(inp.get('base_input'))}, over {_fmt(inp.get('base_input'))} times one hundred, which is {_fmt(res['input_change_pct'])}." , f"The output change is {_fmt(inp.get('changed_output'))} minus {_fmt(inp.get('base_output'))}, over {_fmt(inp.get('base_output'))} times one hundred, which is {_fmt(res['output_change_pct'])}." , f"The sensitivity is {_fmt(res['output_change_pct'])} over {_fmt(res['input_change_pct'])}, which is {_fmt(res['sensitivity'])}." ]
def alt_line(inp, res):
    return f"Check the sensitivity the other way: the output change over the input change is {_fmt(_r5(res['output_change_pct'] / res['input_change_pct']) if res['input_change_pct'] != 0 else 0.0)}, which is the sensitivity." 
def alt_agrees(inp, res):
    return abs(res["sensitivity"] - (_r5(res["output_change_pct"] / res["input_change_pct"]) if res["input_change_pct"] != 0 else 0.0)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"input change {_fmt(res['input_change_pct'])}", f"output change {_fmt(res['output_change_pct'])}", f"sensitivity {_fmt(res['sensitivity'])}", f"absolute sensitivity {_fmt(res['absolute_sensitivity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'base_input': 10, 'changed_input': 12, 'base_output': 100, 'changed_output': 120}
        inp2['base_input'] = rng.randrange(10, 1000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['input_change_pct'] > 20.0:
            over += 1
    return f'100 seeded sensitivity-based design calculators: {over} above the textbook input change and {100 - over} at or under it.'

inputs = {'base_input': 10, 'changed_input': 12, 'base_output': 100, 'changed_output': 120}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

