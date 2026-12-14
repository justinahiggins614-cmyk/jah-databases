"""Demo program for the Federated Database Query Calculator Database (federated-database-query-calculator-signature).
Run: python3 demo-federated-database-query-calculator-signature.py
The calculator computes from the numbers given.
"""
# federated-database-query-calculator-signature record 1: What A Federated Database Query Calculator Is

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
    sources = inp.get("sources")
    rows = inp.get("rows")
    sel = inp.get("selectivity")
    if not _is_whole(sources) or sources < 2 or sources > 100:
        return {"error": "The sources must be a whole number from two to one hundred."}
    if not _is_whole(rows) or rows < 1000 or rows > 100000000:
        return {"error": "The rows must be a whole number from one thousand to one hundred million."}
    if not _is_num(sel) or sel < 0.001 or sel > 1:
        return {"error": "The selectivity must be a number from one thousandth to one."}
    cost = _r5(sources * rows * sel / 1000000)
    joined = _r5(rows * sel)
    per_source = _r5(rows / sources)
    pct = _r5(sel * 100)
    return {"sources": sources, "rows": rows, "selectivity": sel,
            "query_cost": cost, "joined_rows": joined,
            "rows_per_source": per_source, "selectivity_pct": pct}
def _inputs_phrase(inp):
    return f"a query over {_fmt(inp.get('sources'))} sources with {_fmt(inp.get('rows'))} rows and selectivity {_fmt(inp.get('selectivity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The query cost is {_fmt(inp.get('sources'))} times {_fmt(inp.get('rows'))} times {_fmt(inp.get('selectivity'))} over a million, which is {_fmt(res['query_cost'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The query cost is {_fmt(inp.get('sources'))} times {_fmt(inp.get('rows'))} times {_fmt(inp.get('selectivity'))} over a million, which is {_fmt(res['query_cost'])}." , f"The joined rows are {_fmt(inp.get('rows'))} times {_fmt(inp.get('selectivity'))}, which is {_fmt(res['joined_rows'])}." , f"The rows per source are {_fmt(inp.get('rows'))} over {_fmt(inp.get('sources'))}, which is {_fmt(res['rows_per_source'])}." ]
def alt_line(inp, res):
    return f"Check the rows the other way: the rows per source times the sources is {_fmt(_r5(res['rows_per_source'] * res['sources']))}, which is close to the rows." 
def alt_agrees(inp, res):
    return abs(res["rows"] - res["rows_per_source"] * res["sources"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"query cost {_fmt(res['query_cost'])}", f"joined rows {_fmt(res['joined_rows'])}", f"rows per source {_fmt(res['rows_per_source'])}", f"selectivity percent {_fmt(res['selectivity_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sources = rng.randrange(2, 101)
        rows = rng.randrange(1000, 100000001)
        selectivity = rng.randrange(1, 1001) / 1000
        inp = {"sources": sources, "rows": rows, "selectivity": selectivity}
        res = calc_compute(inp)
        if res["joined_rows"] > 1000000:
            over += 1
    return f'100 seeded federated database query calculators: {over} over one million joined rows and {100 - over} at or under one million joined rows.'

inputs = {'sources': 10, 'rows': 1000000, 'selectivity': 0.01}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

