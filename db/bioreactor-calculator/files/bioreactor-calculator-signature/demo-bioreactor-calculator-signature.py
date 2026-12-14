"""Demo program for the Bioreactor Calculator Database (bioreactor-calculator-signature).
Run: python3 demo-bioreactor-calculator-signature.py
The calculator computes from the numbers given.
"""
# bioreactor-calculator-signature record 1: What A Bioreactor Calculator Is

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
    flow = inp.get("flow")
    vol = inp.get("volume")
    if not _is_num(flow) or flow < 0:
        return {"error": "The flow must be a number that is not negative."}
    if not _is_num(vol) or vol <= 0:
        return {"error": "The volume must be a number greater than zero."}
    dil = _r5(flow / vol)
    return {"flow": flow, "volume": vol,
            "dilution": dil,
            "residence": _r5(1 / dil) if dil != 0 else 0.0}

def _inputs_phrase(inp):
    return (f"A flow of {_fmt(inp.get('flow'))} through a volume of {_fmt(inp.get('volume'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The dilution is {_fmt(inp.get('flow'))} over {_fmt(inp.get('volume'))}, "
            f"which is {_fmt(res['dilution'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The dilution is {_fmt(inp.get('flow'))} over {_fmt(inp.get('volume'))}, which is {_fmt(res['dilution'])}.",
            f"The residence is one over the dilution, which is {_fmt(res['residence'])}.",
            f"The flow is {_fmt(inp.get('flow'))} and the volume is {_fmt(inp.get('volume'))}."]

def alt_line(inp, res):
    if res["dilution"] == 0:
        return (f"Work it the other way: with no flow the dilution is zero and the residence "
                f"is zero, which is {_fmt(res['residence'])}.")
    return (f"Work it the other way: the dilution times the residence is "
            f"{_fmt(res['dilution'])} times {_fmt(res['residence'])}, which is "
            f"{_fmt(_r5(res['dilution'] * res['residence']))}, one.")

def alt_agrees(inp, res):
    if res["dilution"] == 0:
        return res["residence"] == 0.0
    return _r5(res["dilution"] * res["residence"]) == 1

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"dilution {_fmt(res['dilution'])}",
            f"residence {_fmt(res['residence'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        flow = (rng.randrange(10, 100)) / 10
        vol = (rng.randrange(10, 100)) / 10
        if flow / vol > 1:
            over += 1
    return f"100 seeded reactors: {over} with a dilution above one and {100 - over} at or under it."

inputs = {'flow': 5, 'volume': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

