"""Demo program for the Gene Expression Calculator Database (gene-expression-calculator-signature).
Run: python3 demo-gene-expression-calculator-signature.py
The calculator computes from the numbers given.
"""
# gene-expression-calculator-signature record 1: What A Gene Expression Calculator Is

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
    reads = inp.get("reads")
    length = inp.get("length")
    total = inp.get("total_reads")
    if not _is_whole(reads) or reads < 0 or reads > 10000000:
        return {"error": "The reads must be a whole number from zero to ten million."}
    if not _is_whole(length) or length < 1 or length > 1000000:
        return {"error": "The length must be a whole number from one to one million."}
    if not _is_whole(total) or total < 1 or total > 1000000000:
        return {"error": "The total reads must be a whole number from one to one billion."}
    reads, length, total = int(reads), int(length), int(total)
    rpkm = _r5(reads / ((length / 1000) * (total / 1000000)))
    return {"reads": reads, "length": length, "total_reads": total,
            "rpkm": rpkm,
            "reads_per_kb": _r5(reads / (length / 1000)),
            "fraction": _r5(reads / total)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('reads'))} reads over {_fmt(inp.get('length'))} bases "
            f"from {_fmt(inp.get('total_reads'))} total reads")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The RPKM is {_fmt(inp.get('reads'))} over the length in kilobases times "
            f"the total reads in millions, which is {_fmt(res['rpkm'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The RPKM is {_fmt(inp.get('reads'))} over the length in kilobases times the total reads in millions, which is {_fmt(res['rpkm'])}.",
            f"The reads per kilobase are {_fmt(inp.get('reads'))} over the length in kilobases, which is {_fmt(res['reads_per_kb'])}.",
            f"The fraction is {_fmt(inp.get('reads'))} over {_fmt(inp.get('total_reads'))}, which is {_fmt(res['fraction'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the RPKM times the length in kilobases times the total reads "
            f"in millions is {_fmt(res['rpkm'])} times {_fmt(_r5(inp.get('length') / 1000))} times "
            f"{_fmt(_r5(inp.get('total_reads') / 1000000))}, which is "
            f"{_fmt(_r5(res['rpkm'] * (inp.get('length') / 1000) * (inp.get('total_reads') / 1000000)))}, the reads.")

def alt_agrees(inp, res):
    return _r5(res["rpkm"] * (inp.get("length") / 1000) * (inp.get("total_reads") / 1000000)) == inp.get("reads")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"RPKM {_fmt(res['rpkm'])}",
            f"reads per kilobase {_fmt(res['reads_per_kb'])}",
            f"fraction {_fmt(res['fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        reads = rng.randrange(50, 550)
        length = (rng.randrange(1, 21)) * 100
        total = (rng.randrange(10, 100)) * 100000
        if reads / ((length / 1000) * (total / 1000000)) > 25:
            over += 1
    return f"100 seeded genes: {over} with an RPKM above twenty five and {100 - over} at or under it."

inputs = {'reads': 500, 'length': 2000, 'total_reads': 10000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

