"""Demo program for the Calculator Composition System Database (calculator-composition-system-signature).
Run: python3 demo-calculator-composition-system-signature.py
The calculator computes from the numbers given.
"""
# calculator-composition-system-signature record 1: What A Calculator Composition System Is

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
    cal = inp.get("calcs")
    inp_ = inp.get("inputs_per")
    out_ = inp.get("outputs_per")
    if not _is_whole(cal) or cal < 2 or cal > 50:
        return {"error": "The calculators must be a whole number from two to fifty."}
    if not _is_whole(inp_) or inp_ < 1 or inp_ > 20:
        return {"error": "The inputs per calculator must be a whole number from one to twenty."}
    if not _is_whole(out_) or out_ < 1 or out_ > 20:
        return {"error": "The outputs per calculator must be a whole number from one to twenty."}
    total_in = cal * inp_
    total_out = cal * out_
    chains = cal * (cal - 1) // 2
    ratio = _r5(total_in / total_out)
    return {"calcs": cal, "inputs_per": inp_, "outputs_per": out_,
            "total_inputs": total_in, "total_outputs": total_out,
            "chains": chains, "io_ratio": ratio}
def _inputs_phrase(inp):
    return f"a composition of {_fmt(inp.get('calcs'))} calculators with {_fmt(inp.get('inputs_per'))} inputs each and {_fmt(inp.get('outputs_per'))} outputs each" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total inputs are {_fmt(inp.get('calcs'))} times {_fmt(inp.get('inputs_per'))}, which is {_fmt(res['total_inputs'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total inputs are {_fmt(inp.get('calcs'))} times {_fmt(inp.get('inputs_per'))}, which is {_fmt(res['total_inputs'])}." , f"The total outputs are {_fmt(inp.get('calcs'))} times {_fmt(inp.get('outputs_per'))}, which is {_fmt(res['total_outputs'])}." , f"The chains are {_fmt(inp.get('calcs'))} times one less than the calculators, over two, which is {_fmt(res['chains'])}." ]
def alt_line(inp, res):
    return f"Check the inputs per calculator the other way: the total inputs over the calculators are {_fmt(_r5(res['total_inputs'] / res['calcs']))}, which is the inputs per calculator." 
def alt_agrees(inp, res):
    return abs(res["inputs_per"] - res["total_inputs"] / res["calcs"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total inputs {_fmt(res['total_inputs'])}", f"total outputs {_fmt(res['total_outputs'])}", f"chains {_fmt(res['chains'])}", f"input output ratio {_fmt(res['io_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"calcs": rng.randrange(2, 51), "inputs_per": rng.randrange(1, 21), "outputs_per": rng.randrange(1, 21)}
        res = calc_compute(inp)
        if res["total_inputs"] > 50:
            over += 1
    return f'100 seeded calculator composition systems: {over} over fifty inputs in total and {100 - over} at or under fifty inputs in total.'

inputs = {'calcs': 10, 'inputs_per': 4, 'outputs_per': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

