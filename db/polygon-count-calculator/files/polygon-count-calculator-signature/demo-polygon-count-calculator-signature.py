"""Demo program for the Polygon Count Calculator Database (polygon-count-calculator-signature).
Run: python3 demo-polygon-count-calculator-signature.py
The calculator computes from the numbers given.
"""
# polygon-count-calculator-signature record 1: What A Polygon Count Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    v = inp.get("models")
    if not _is_whole(v) or v < 1 or v > 10000:
        return {"error": "The models must be a whole number from one to ten thousand."}
    models = int(v)
    v = inp.get("polygons_per_model")
    if not _is_whole(v) or v < 1 or v > 10000000:
        return {"error": "The polygons per model must be a whole number from one to ten million."}
    polygons_per_model = int(v)
    v = inp.get("lod_percent")
    if not _is_num(v) or v < 1 or v > 100:
        return {"error": "The detail level must be a number from one to one hundred percent."}
    lod_percent = v
    v = inp.get("target_budget")
    if not _is_whole(v) or v < 1 or v > 100000000:
        return {"error": "The target budget must be a whole number from one to one hundred million polygons."}
    target_budget = int(v)

    total_polygons = models * polygons_per_model
    lod_polygons = total_polygons * lod_percent / 100.0
    budget_remaining = target_budget - total_polygons
    lod_saving = total_polygons - lod_polygons

    res = {"models": models, "polygons_per_model": polygons_per_model, "lod_percent": lod_percent, "target_budget": target_budget}
    res["total_polygons"] = _r5(total_polygons)
    res["lod_polygons"] = _r5(lod_polygons)
    res["budget_remaining"] = _r5(budget_remaining)
    res["lod_saving"] = _r5(lod_saving)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("models " + _fmt(res["models"]) + " models")
    parts.append("polygons per model " + _fmt(res["polygons_per_model"]) + " polygons")
    parts.append("detail level " + _fmt(res["lod_percent"]) + " percent")
    parts.append("target budget " + _fmt(res["target_budget"]) + " polygons")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("models " + _fmt(inp.get("models")) + " models")
    parts.append("polygons per model " + _fmt(inp.get("polygons_per_model")) + " polygons")
    parts.append("detail level " + _fmt(inp.get("lod_percent")) + " percent")
    parts.append("target budget " + _fmt(inp.get("target_budget")) + " polygons")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total polygons {_fmt(res['total_polygons'])} polygons", f"reduced polygons {_fmt(res['lod_polygons'])} polygons", f"budget remaining {_fmt(res['budget_remaining'])} polygons", f"polygons saved {_fmt(res['lod_saving'])} polygons"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_polygons"] > 100000:
            over += 1
    return f"100 seeded polygon counts: {over} with total polygons over 100000 and {100 - over} at or under it."

TABLES = {'models': [1, 5, 10, 50], 'polygons_per_model': [100, 1000, 50000, 200000], 'lod_percent': [10, 25, 50, 100], 'target_budget': [10000, 100000, 400000, 1000000]}

inputs = {'models': 10, 'polygons_per_model': 50000, 'lod_percent': 50, 'target_budget': 400000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

