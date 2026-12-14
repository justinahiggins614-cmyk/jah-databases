"""Demo program for the Geospatial Intelligence Calculator Database (geospatial-intelligence-calculator-signature).
Run: python3 demo-geospatial-intelligence-calculator-signature.py
The calculator computes from the numbers given.
"""
# geospatial-intelligence-calculator-signature record 1: What A Geospatial Intelligence Calculator Is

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
    area = inp.get("area_km2")
    features = inp.get("features")
    analysts = inp.get("analysts")
    reports = inp.get("reports")
    if not _is_num(area) or area <= 0 or area > 10000:
        return {"error": "The area must be a number greater than zero and no more than ten thousand."}
    if not _is_whole(features) or features < 1 or features > 1000000:
        return {"error": "The features must be a whole number from one to one million."}
    if not _is_whole(analysts) or analysts < 1 or analysts > 1000:
        return {"error": "The analysts must be a whole number from one to one thousand."}
    if not _is_whole(reports) or reports < 1 or reports > 100000:
        return {"error": "The reports must be a whole number from one to one hundred thousand."}
    density = _r5(features / area)
    rpa = _r5(reports / analysts)
    fpr = _r5(features / reports)
    rpk = _r5(reports / area)
    return {"area_km2": area, "features": int(features),
            "analysts": int(analysts), "reports": int(reports),
            "feature_density": density, "reports_per_analyst": rpa,
            "features_per_report": fpr, "reports_per_km2": rpk}
def _inputs_phrase(inp):
    return f"an intelligence picture over {_fmt(inp.get('area_km2'))} square kilometres with {_fmt(inp.get('features'))} features, {_fmt(inp.get('analysts'))} analysts, and {_fmt(inp.get('reports'))} reports" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The feature density is {_fmt(inp.get('features'))} over {_fmt(inp.get('area_km2'))}, which is {_fmt(res['feature_density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The feature density is {_fmt(inp.get('features'))} over {_fmt(inp.get('area_km2'))}, which is {_fmt(res['feature_density'])}." , f"The reports per analyst are {_fmt(inp.get('reports'))} over {_fmt(inp.get('analysts'))}, which is {_fmt(res['reports_per_analyst'])}." , f"The features per report are {_fmt(inp.get('features'))} over {_fmt(inp.get('reports'))}, which is {_fmt(res['features_per_report'])}." ]
def alt_line(inp, res):
    return f"Check the density the other way: the feature density times the area is {_fmt(_r5(res['feature_density'] * res['area_km2']))}, which is the features." 
def alt_agrees(inp, res):
    return abs(_r5(res["feature_density"] * res["area_km2"]) - res["features"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"feature density {_fmt(res['feature_density'])}", f"reports per analyst {_fmt(res['reports_per_analyst'])}", f"features per report {_fmt(res['features_per_report'])}", f"reports per square kilometre {_fmt(res['reports_per_km2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100001) / 10
        f = rng.randrange(1, 1000001)
        if f / a > 10:
            over += 1
    return f'100 seeded pictures: {over} with a feature density over ten and {100 - over} at or under it.'

inputs = {'area_km2': 100, 'features': 500, 'analysts': 10, 'reports': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

