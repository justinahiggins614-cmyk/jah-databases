"""Demo program for the Logic Gate Calculator Database (logic-gate-calculator-signature).
Run: python3 demo-logic-gate-calculator-signature.py
The calculator computes from the numbers given.
"""
# logic-gate-calculator-signature record 1: What A Logic Gate Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


GATES = ("AND", "OR", "NOT", "XOR", "NAND", "NOR", "XNOR")
TRUE_COUNT = {"AND": 1, "OR": 3, "NOT": 2, "XOR": 2, "NAND": 3, "NOR": 1, "XNOR": 2}

def _gate(g, a, b):
    if g == "AND":
        return a & b
    if g == "OR":
        return a | b
    if g == "NOT":
        return 1 - a
    if g == "XOR":
        return a ^ b
    if g == "NAND":
        return 1 - (a & b)
    if g == "NOR":
        return 1 - (a | b)
    return 1 - (a ^ b)

def calc_compute(inp):
    a = inp.get("a")
    b = inp.get("b")
    g = inp.get("gate")
    if not _is_whole(a) or a not in (0, 1):
        return {"error": "The first bit must be zero or one."}
    if not _is_whole(b) or b not in (0, 1):
        return {"error": "The second bit must be zero or one."}
    if g not in GATES:
        return {"error": "The gate must be AND, OR, NOT, XOR, NAND, NOR, or XNOR."}
    return {"a": int(a), "b": int(b), "gate": g,
            "output_bit": _gate(g, int(a), int(b)),
            "true_count": TRUE_COUNT[g]}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("The " + res["gate"] + " gate with inputs " + _fmt(res["a"]) +
            " and " + _fmt(res["b"]) + " gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The " + res["gate"] + " gate with inputs " + _fmt(res["a"]) +
            " and " + _fmt(res["b"]) + " has output " +
            _fmt(res["output_bit"]) + ", and " + _fmt(res["true_count"]) +
            " of the four input pairs give one.")

def reject_line(inp, res):
    return (f"The {_fmt(inp.get('gate'))} gate with inputs {_fmt(inp.get('a'))} "
            f"and {_fmt(inp.get('b'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["AND is one only when both inputs are one; here both inputs are one, so the output is one.",
            "The four input pairs are zero zero, zero one, one zero, and one one.",
            "Only the pair one one gives one, so the true count is one.",
            "The output is 1 and the true count is 1."]

def alt_line(inp, res):
    return ("The gate run on the swapped inputs gives " +
            _fmt(_gate(res["gate"], res["b"], res["a"])) +
            ", the same output.")

def alt_agrees(inp, res):
    return _gate(res["gate"], res["b"], res["a"]) == res["output_bit"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"output {_fmt(res['output_bit'])}",
            f"true count {_fmt(res['true_count'])}", f"gate {res['gate']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 2)
        b = rng.randrange(0, 2)
        if (a & b) == 1:
            over += 1
    return f"100 seeded pairs: {over} give an AND of one and {100 - over} give zero."

inputs = {'a': 1, 'b': 1, 'gate': 'AND'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

