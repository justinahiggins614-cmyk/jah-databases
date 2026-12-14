"""Demo program for the Archaeological Dating Calculator Database (archaeological-dating-calculator-signature).
Run: python3 demo-archaeological-dating-calculator-signature.py
The calculator computes from the numbers given.
"""
# archaeological-dating-calculator-signature record 1: What An Archaeological Dating Calculator Is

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
    sample_age = inp.get("sample_age")
    if not _is_whole(sample_age) or sample_age < 100 or sample_age > 100000:
        return {"error": "The sample age must be a whole number from one hundred to one hundred thousand."}
    layers = inp.get("layers")
    if not _is_whole(layers) or layers < 1 or layers > 100:
        return {"error": "The layers must be a whole number from one to one hundred."}
    artifacts = inp.get("artifacts")
    if not _is_whole(artifacts) or artifacts < 1 or artifacts > 100000:
        return {"error": "The artifacts must be a whole number from one to one hundred thousand."}
    apl = _r5(sample_age / layers)
    art_l = _r5(artifacts / layers)
    apy = _r5(artifacts / sample_age)
    ypa = _r5(sample_age / artifacts)
    return {"sample_age": int(sample_age), "layers": int(layers), "artifacts": int(artifacts), "age_per_layer": apl, "artifacts_per_layer": art_l, "artifacts_per_year": apy, "years_per_artifact": ypa}
def _inputs_phrase(inp):
    return f"a sample of {_fmt(inp.get('sample_age'))} years with {_fmt(inp.get('layers'))} layers and {_fmt(inp.get('artifacts'))} artifacts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The age per layer is {_fmt(inp.get('sample_age'))} over {_fmt(inp.get('layers'))}, which is {_fmt(res['age_per_layer'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The age per layer is {_fmt(inp.get('sample_age'))} over {_fmt(inp.get('layers'))}, which is {_fmt(res['age_per_layer'])}." , f"The artifacts per layer are {_fmt(inp.get('artifacts'))} over {_fmt(inp.get('layers'))}, which is {_fmt(res['artifacts_per_layer'])}." , f"The years per artifact are {_fmt(inp.get('sample_age'))} over {_fmt(inp.get('artifacts'))}, which is {_fmt(res['years_per_artifact'])}." ]
def alt_line(inp, res):
    return f"Check the years the other way: the years per artifact times the artifacts per year are {_fmt(_r5(res['years_per_artifact'] * res['artifacts_per_year']))}, which is one." 
def alt_agrees(inp, res):
    return abs(res["years_per_artifact"] * res["artifacts_per_year"] - 1) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"age per layer {_fmt(res['age_per_layer'])}", f"artifacts per layer {_fmt(res['artifacts_per_layer'])}", f"artifacts per year {_fmt(res['artifacts_per_year'])}", f"years per artifact {_fmt(res['years_per_artifact'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(100, 100001)
        l = rng.randrange(1, 101)
        if a / l > 500:
            over += 1
    return f'100 seeded samples: {over} with over five hundred years per layer and {100 - over} at or under five hundred.'

inputs = {'sample_age': 5000, 'layers': 10, 'artifacts': 250}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

