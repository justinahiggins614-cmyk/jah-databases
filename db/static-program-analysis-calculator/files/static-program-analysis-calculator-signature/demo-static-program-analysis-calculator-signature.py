"""Demo program for the Static Program Analysis Calculator Database (static-program-analysis-calculator-signature).
Run: python3 demo-static-program-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# static-program-analysis-calculator-signature record 1: What A Static Program Analysis Calculator Is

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
    lines = inp.get("lines")
    warnings = inp.get("warnings")
    errors = inp.get("errors")
    functions = inp.get("functions")
    if not _is_whole(lines) or lines < 1 or lines > 1000000:
        return {"error": "The line count must be a whole number from one to one million."}
    if not _is_whole(warnings) or warnings < 0 or warnings > 100000:
        return {"error": "The warning count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(errors) or errors < 0 or errors > 100000:
        return {"error": "The error count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(functions) or functions < 1 or functions > 100000:
        return {"error": "The function count must be a whole number from one to one hundred thousand."}
    warnings_per_thousand = _r5(inp.get("warnings") / inp.get("lines") * 1000 if inp.get("lines") > 0 else 0)
    errors_per_thousand = _r5(inp.get("errors") / inp.get("lines") * 1000 if inp.get("lines") > 0 else 0)
    defects_per_thousand = _r5((inp.get("warnings") + inp.get("errors")) / inp.get("lines") * 1000 if inp.get("lines") > 0 else 0)
    clean_pct = _r5(max(0, inp.get("lines") - inp.get("warnings") - inp.get("errors")) / inp.get("lines") * 100 if inp.get("lines") > 0 else 0)
    return {"lines": lines, "warnings": warnings, "errors": errors, "functions": functions, "warnings_per_thousand": warnings_per_thousand, "errors_per_thousand": errors_per_thousand, "defects_per_thousand": defects_per_thousand, "clean_pct": clean_pct}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('lines'))}, {_fmt(inp.get('warnings'))}, {_fmt(inp.get('errors'))}, and {_fmt(inp.get('functions'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The warnings per thousand is {_fmt(res['warnings_per_thousand'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The warnings per thousand are the warnings over the lines, times one thousand, which is {_fmt(res['warnings_per_thousand'])}." , f"The errors per thousand are the errors over the lines, times one thousand, which is {_fmt(res['errors_per_thousand'])}." , f"The defects per thousand are the warnings plus the errors, over the lines, times one thousand, which is {_fmt(res['defects_per_thousand'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the warnings per thousand times the lines gives {_fmt(_r5(res['warnings_per_thousand'] * (inp.get('lines'))))} which is the warnings, times one thousand." 
def alt_agrees(inp, res):
    return abs(_r5(res['warnings_per_thousand'] * (inp.get('lines'))) - (inp.get('warnings') * 1000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"warnings per thousand {_fmt(res['warnings_per_thousand'])}", f"errors per thousand {_fmt(res['errors_per_thousand'])}", f"defects per thousand {_fmt(res['defects_per_thousand'])}", f"clean share {_fmt(res['clean_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'lines': rng.randrange(1, 1000001), 'warnings': rng.randrange(0, 100001), 'errors': rng.randrange(0, 100001), 'functions': rng.randrange(1, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["warnings_per_thousand"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a warnings per thousand above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'lines': 10000, 'warnings': 50, 'errors': 10, 'functions': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

