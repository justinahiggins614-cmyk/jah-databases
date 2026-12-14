"""Demo program for the Data Lake Capacity Calculator Database (data-lake-capacity-calculator-signature).
Run: python3 demo-data-lake-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# data-lake-capacity-calculator-signature record 1: What A Data Lake Capacity Calculator Is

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
    files = inp.get("files")
    if not _is_whole(files) or files < 1 or files > 100000:
        return {"error": "The files must be a whole number from one to one hundred thousand."}
    files = int(files)
    avg_file_mb = inp.get("avg_file_mb")
    if not _is_num(avg_file_mb) or avg_file_mb < 1 or avg_file_mb > 10000:
        return {"error": "The average file size must be a number from one to ten thousand."}
    retention_years = inp.get("retention_years")
    if not _is_num(retention_years) or retention_years < 1 or retention_years > 10:
        return {"error": "The retention years must be a number from one to ten."}
    total_mb = _r5(files * avg_file_mb)
    total_gb = _r5(total_mb / 1000)
    yearly_gb = _r5(total_gb / retention_years)
    total_tb = _r5(total_gb / 1000)
    return {"files": files, "avg_file_mb": avg_file_mb, "retention_years": retention_years, "total_mb": total_mb, "total_gb": total_gb, "yearly_gb": yearly_gb, "total_tb": total_tb}
def _inputs_phrase(inp):
    return f"a data lake capacity calculator of {_fmt(inp.get('files'))} files, {_fmt(inp.get('avg_file_mb'))} megabytes, and {_fmt(inp.get('retention_years'))} years"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total megabytes are {_fmt(inp.get('files'))} times {_fmt(inp.get('avg_file_mb'))}, which is {_fmt(res['total_mb'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total megabytes are {_fmt(inp.get('files'))} times {_fmt(inp.get('avg_file_mb'))}, which is {_fmt(res['total_mb'])}." , f"The total gigabytes are {_fmt(res['total_mb'])} over one thousand, which is {_fmt(res['total_gb'])}." , f"The gigabytes per year are {_fmt(res['total_gb'])} over {_fmt(inp.get('retention_years'))}, which is {_fmt(res['yearly_gb'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the gigabytes per year times the retention years is {_fmt(_r5(res['yearly_gb'] * res['retention_years']))}, which is the total gigabytes." 
def alt_agrees(inp, res):
    return abs(res["yearly_gb"] * res["retention_years"] - res["total_gb"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total megabytes {_fmt(res['total_mb'])}", f"total gigabytes {_fmt(res['total_gb'])}", f"gigabytes per year {_fmt(res['yearly_gb'])}", f"total terabytes {_fmt(res['total_tb'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        files = rng.randrange(1, 100001)
        avg_file_mb = rng.randrange(100, 1000001) / 100
        retention_years = rng.randrange(100, 1001) / 100
        res = calc_compute({"files": files, "avg_file_mb": avg_file_mb, "retention_years": retention_years})
        if "error" not in res and res["total_mb"] > 1000.0:
            over += 1
    return f'100 seeded data lake capacity calculators: {over} with total megabytes over 1000 and {100 - over} at or under it.'

inputs = {'files': 100, 'avg_file_mb': 10, 'retention_years': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

