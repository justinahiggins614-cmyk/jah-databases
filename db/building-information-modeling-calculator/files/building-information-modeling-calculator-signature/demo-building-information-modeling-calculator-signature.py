"""Demo program for the Building Information Modeling Calculator Database (building-information-modeling-calculator-signature).
Run: python3 demo-building-information-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# building-information-modeling-calculator-signature record 1: What A Building Information Modeling Calculator Is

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
    elements = inp.get("elements")
    params = inp.get("params_per_element")
    bytes_per = inp.get("bytes_per_param")
    if not _is_whole(elements) or elements < 1 or elements > 1000000:
        return {"error": "The elements must be a whole number from one to one million."}
    if not _is_whole(params) or params < 1 or params > 1000:
        return {"error": "The parameters per element must be a whole number from one to one thousand."}
    if not _is_whole(bytes_per) or bytes_per < 1 or bytes_per > 1024:
        return {"error": "The bytes per parameter must be a whole number from one to one thousand and twenty-four."}
    elements = int(elements)
    params = int(params)
    bytes_per = int(bytes_per)
    total_params = _r5(elements * params)
    total_bytes = _r5(total_params * bytes_per)
    kb = _r5(total_bytes / 1024)
    mb = _r5(kb / 1024)
    return {"elements": elements, "params_per_element": params, "bytes_per_param": bytes_per,
            "total_params": total_params, "total_bytes": total_bytes,
            "size_kb": kb, "size_mb": mb}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('elements'))} elements with {_fmt(inp.get('params_per_element'))} parameters each "
            f"at {_fmt(inp.get('bytes_per_param'))} bytes per parameter")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total parameters are the elements times the parameters per element, which is "
            f"{_fmt(res['elements'])} times {_fmt(res['params_per_element'])}, which is "
            f"{_fmt(res['total_params'])} parameters.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total parameters are {_fmt(inp.get('elements'))} times {_fmt(inp.get('params_per_element'))}, which is {_fmt(res['total_params'])} parameters.",
            f"The bytes are {_fmt(res['total_params'])} times {_fmt(inp.get('bytes_per_param'))}, which is {_fmt(res['total_bytes'])} bytes.",
            f"The megabytes are {_fmt(res['size_kb'])} over one thousand and twenty-four, which is {_fmt(res['size_mb'])} megabytes."]

def alt_line(inp, res):
    return (f"Work it from the kilobytes: {_fmt(res['size_kb'])} over one thousand and twenty-four "
            f"is {_fmt(res['size_mb'])}, the size in megabytes.")

def alt_agrees(inp, res):
    return _r5(res["size_kb"] / 1024) == res["size_mb"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total parameters {_fmt(res['total_params'])}",
            f"total bytes {_fmt(res['total_bytes'])}",
            f"size {_fmt(res['size_kb'])} kilobytes",
            f"size {_fmt(res['size_mb'])} megabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        elements = rng.randrange(100, 10001)
        params = rng.randrange(5, 21)
        bytes_per = rng.randrange(4, 17)
        mb = _r5(_r5(_r5(elements * params * bytes_per) / 1024) / 1024)
        if mb > 1:
            over += 1
    return f"100 seeded models: {over} with a size over one megabyte and {100 - over} at or under it."

inputs = {'elements': 5000, 'params_per_element': 12, 'bytes_per_param': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

