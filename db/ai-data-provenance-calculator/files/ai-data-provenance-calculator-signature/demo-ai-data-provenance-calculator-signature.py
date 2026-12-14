"""Demo program for the AI Data Provenance Calculator Database (ai-data-provenance-calculator-signature).
Run: python3 demo-ai-data-provenance-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-data-provenance-calculator-signature record 1: What An AI Data Provenance Calculator Is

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
    datasets = inp.get("datasets")
    records = inp.get("records")
    depth = inp.get("lineage_depth")
    if not _is_whole(datasets) or datasets < 1 or datasets > 1000:
        return {"error": "The datasets must be a whole number from one to one thousand."}
    if not _is_whole(records) or records < 100 or records > 100000000:
        return {"error": "The records must be a whole number from one hundred to one hundred million."}
    if not _is_whole(depth) or depth < 1 or depth > 50:
        return {"error": "The lineage depth must be a whole number from one to fifty."}
    links = _r5(datasets * depth)
    per_dataset = _r5(records / datasets)
    entries = _r5(records * depth / 1000)
    trace = _r5(depth / (depth + 1) * 100)
    return {"datasets": datasets, "records": records, "lineage_depth": depth,
            "lineage_links": links, "records_per_dataset": per_dataset,
            "lineage_entries": entries, "traceability": trace}
def _inputs_phrase(inp):
    return f"a lineage with {_fmt(inp.get('datasets'))} datasets, {_fmt(inp.get('records'))} records, and depth {_fmt(inp.get('lineage_depth'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The lineage links are {_fmt(inp.get('datasets'))} times {_fmt(inp.get('lineage_depth'))}, which is {_fmt(res['lineage_links'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The lineage links are {_fmt(inp.get('datasets'))} times {_fmt(inp.get('lineage_depth'))}, which is {_fmt(res['lineage_links'])}." , f"The records per dataset are {_fmt(inp.get('records'))} over {_fmt(inp.get('datasets'))}, which is {_fmt(res['records_per_dataset'])}." , f"The lineage entries are {_fmt(inp.get('records'))} times {_fmt(inp.get('lineage_depth'))} over one thousand, which is {_fmt(res['lineage_entries'])}." ]
def alt_line(inp, res):
    return f"Check the lineage depth the other way: the lineage links over the datasets is {_fmt(_r5(res['lineage_links'] / res['datasets']))}, which is the lineage depth." 
def alt_agrees(inp, res):
    return abs(res["lineage_depth"] - res["lineage_links"] / res["datasets"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"lineage links {_fmt(res['lineage_links'])}", f"records per dataset {_fmt(res['records_per_dataset'])}", f"lineage entries {_fmt(res['lineage_entries'])}", f"traceability {_fmt(res['traceability'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"datasets": rng.randrange(1, 1001), "records": rng.randrange(100, 100000001), "lineage_depth": rng.randrange(1, 51)}
        res = calc_compute(inp)
        if res["lineage_links"] > 10000:
            over += 1
    return f'100 seeded AI data provenance calculators: {over} over ten thousand lineage links and {100 - over} at or under ten thousand lineage links.'

inputs = {'datasets': 50, 'records': 1000000, 'lineage_depth': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

