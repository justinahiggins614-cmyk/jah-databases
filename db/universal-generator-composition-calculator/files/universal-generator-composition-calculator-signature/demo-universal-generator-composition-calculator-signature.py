"""Demo program for the Universal Generator Composition Calculator Database (universal-generator-composition-calculator-signature).
Run: python3 demo-universal-generator-composition-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-generator-composition-calculator-signature record 1: What A Universal Generator Composition Calculator Is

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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def calc_compute(inp):
    generators = inp.get("generators")
    stages = inp.get("stages")
    inputs = inp.get("inputs")
    success = inp.get("success_percent")
    if not _is_whole(generators) or generators < 1:
        return {"error": "The generators must be a whole number of one or more."}
    if not _is_whole(stages) or stages < 1 or stages > 10:
        return {"error": "The stages must be a whole number from one to ten."}
    if not _is_whole(inputs) or inputs < 0:
        return {"error": "The inputs must be a whole number that is not negative."}
    if not _is_num(success) or success < 0 or success > 100:
        return {"error": "The success must be a number from zero to one hundred."}
    steps = int(generators) * int(stages)
    yld = _r5((success / 100.0) ** int(stages))
    composed = _r5(inputs * yld)
    return {"generators": int(generators), "stages": int(stages),
            "inputs": int(inputs), "success_percent": success,
            "total_steps": steps, "yield_rate": yld,
            "composed_outputs": composed,
            "outputs_per_generator": _r5(composed / generators),
            "loss": _r5(inputs - composed),
            "efficiency_percent": _r5(yld * 100)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('generators'))} generators over {_fmt(inp.get('stages'))} stages")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('generators'))} generators over {_fmt(inp.get('stages'))} stages "
            f"take {_fmt(res['total_steps'])} total steps and give {_fmt(res['composed_outputs'])} composed outputs.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total steps are {_fmt(inp.get('generators'))} generators times {_fmt(inp.get('stages'))} stages, which is {_fmt(res['total_steps'])}.",
            f"The yield is {_fmt(inp.get('success_percent'))} percent raised to {_fmt(inp.get('stages'))} stages, which is {_fmt(res['yield_rate'])}.",
            f"The composed outputs are {_fmt(inp.get('inputs'))} inputs times the yield, which is {_fmt(res['composed_outputs'])}."]

def alt_line(inp, res):
    return (f"Check the loss: {_fmt(inp.get('inputs'))} inputs minus {_fmt(res['composed_outputs'])} composed outputs "
            f"give the same loss of {_fmt(res['loss'])}.")

def alt_agrees(inp, res):
    yld = _r5((inp.get("success_percent") / 100.0) ** int(inp.get("stages")))
    return _r5(inp.get("inputs") * yld) == res["composed_outputs"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total steps {_fmt(res['total_steps'])}",
            f"yield rate {_fmt(res['yield_rate'])}",
            f"composed outputs {_fmt(res['composed_outputs'])}",
            f"outputs per generator {_fmt(res['outputs_per_generator'])}",
            f"loss {_fmt(res['loss'])}",
            f"efficiency percent {_fmt(res['efficiency_percent'])}"]

def seeded_hundred():
    rng = random.Random(717)
    over = 0
    for _ in range(100):
        stages = rng.randrange(1, 6)
        success = rng.randrange(50, 101)
        if (success / 100.0) ** stages > 0.5:
            over += 1
    return f"100 seeded compositions: {over} with a yield over one half and {100 - over} at or under it."

inputs = {'generators': 4, 'stages': 2, 'inputs': 1000, 'success_percent': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

