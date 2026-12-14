"""Demo program for the Hardware Description Language Calculator Database (hardware-description-language-calculator-signature).
Run: python3 demo-hardware-description-language-calculator-signature.py
The calculator computes from the numbers given.
"""
# hardware-description-language-calculator-signature record 1: What A Hardware Description Language Calculator Is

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
    mods = inp.get("modules")
    tbs = inp.get("testbenches")
    if not _is_whole(lines) or lines < 100 or lines > 100000:
        return {"error": "The lines must be a whole number from one hundred to one hundred thousand."}
    if not _is_whole(mods) or mods < 1 or mods > 1000:
        return {"error": "The modules must be a whole number from one to one thousand."}
    if not _is_whole(tbs) or tbs < 1 or tbs > 500:
        return {"error": "The testbenches must be a whole number from one to five hundred."}
    lpm = _r5(lines / mods)
    tpm = _r5(tbs / mods)
    cpl = _r5(tbs / lines * 100)
    total = _r5(lines + mods + tbs)
    return {"lines": lines, "modules": mods, "testbenches": tbs,
            "lines_per_module": lpm, "testbenches_per_module": tpm,
            "coverage_per_line": cpl, "total_artifacts": total}
def _inputs_phrase(inp):
    return f"a description with {_fmt(inp.get('lines'))} lines, {_fmt(inp.get('modules'))} modules, and {_fmt(inp.get('testbenches'))} testbenches" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The lines per module are {_fmt(inp.get('lines'))} over {_fmt(inp.get('modules'))}, which is {_fmt(res['lines_per_module'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The lines per module are {_fmt(inp.get('lines'))} over {_fmt(inp.get('modules'))}, which is {_fmt(res['lines_per_module'])}." , f"The testbenches per module are {_fmt(inp.get('testbenches'))} over {_fmt(inp.get('modules'))}, which is {_fmt(res['testbenches_per_module'])}." , f"The coverage per line is {_fmt(inp.get('testbenches'))} over {_fmt(inp.get('lines'))} times one hundred, which is {_fmt(res['coverage_per_line'])}." ]
def alt_line(inp, res):
    return f"Check the testbenches the other way: the total artifacts minus the lines minus the modules is {_fmt(_r5(res['total_artifacts'] - res['lines'] - res['modules']))}, which is the testbenches." 
def alt_agrees(inp, res):
    return abs(res["testbenches"] - (res["total_artifacts"] - res["lines"] - res["modules"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"lines per module {_fmt(res['lines_per_module'])}", f"testbenches per module {_fmt(res['testbenches_per_module'])}", f"coverage per line {_fmt(res['coverage_per_line'])}", f"total artifacts {_fmt(res['total_artifacts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"lines": rng.randrange(100, 100001), "modules": rng.randrange(1, 1001), "testbenches": rng.randrange(1, 501)}
        res = calc_compute(inp)
        if res["total_artifacts"] > 50000:
            over += 1
    return f'100 seeded hardware description language calculators: {over} over fifty thousand artifacts and {100 - over} at or under fifty thousand artifacts.'

inputs = {'lines': 10000, 'modules': 50, 'testbenches': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

