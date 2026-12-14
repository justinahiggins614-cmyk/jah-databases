"""Demo program for the Forestry Calculator Database (forestry-calculator-signature).
Run: python3 demo-forestry-calculator-signature.py
The calculator computes from the numbers given.
"""
# forestry-calculator-signature record 1: What A Forestry Calculator Is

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
    v = inp.get("area_ha")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The ground area must be a number zero or larger."}
    area_ha = v
    v = inp.get("trees_per_ha")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The trees on one hectare must be a number zero or larger."}
    trees_per_ha = v
    v = inp.get("dbh_cm")
    if not _is_num(v) or v < 1 or v > 500:
        return {"error": "The trunk width must be a number from one to five hundred centimetres."}
    dbh_cm = v
    v = inp.get("height_m")
    if not _is_num(v) or v < 0.1 or v > 100:
        return {"error": "The height must be a number from one tenth of a metre to one hundred metres."}
    height_m = v
    v = inp.get("form_factor")
    if not _is_num(v) or v < 0.1 or v > 1:
        return {"error": "The shape share must be a number from one tenth to one."}
    form_factor = v

    total_trees = area_ha * trees_per_ha
    basal_area_m2_per_ha = trees_per_ha * math.pi * (dbh_cm / 200.0) * (dbh_cm / 200.0)
    volume_m3_per_ha = basal_area_m2_per_ha * height_m * form_factor
    total_volume_m3 = volume_m3_per_ha * area_ha

    res = {"area_ha": area_ha, "trees_per_ha": trees_per_ha, "dbh_cm": dbh_cm, "height_m": height_m, "form_factor": form_factor}
    res["total_trees"] = _r5(total_trees)
    res["basal_area_m2_per_ha"] = _r5(basal_area_m2_per_ha)
    res["volume_m3_per_ha"] = _r5(volume_m3_per_ha)
    res["total_volume_m3"] = _r5(total_volume_m3)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("ground area " + _fmt(res["area_ha"]) + " hectares")
    parts.append("trees on one hectare " + _fmt(res["trees_per_ha"]) + " trees per hectare")
    parts.append("trunk width " + _fmt(res["dbh_cm"]) + " centimetres")
    parts.append("height " + _fmt(res["height_m"]) + " metres")
    parts.append("shape share " + _fmt(res["form_factor"]) + " share")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("ground area " + _fmt(inp.get("area_ha")) + " hectares")
    parts.append("trees on one hectare " + _fmt(inp.get("trees_per_ha")) + " trees per hectare")
    parts.append("trunk width " + _fmt(inp.get("dbh_cm")) + " centimetres")
    parts.append("height " + _fmt(inp.get("height_m")) + " metres")
    parts.append("shape share " + _fmt(inp.get("form_factor")) + " share")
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
    return [f"total trees {_fmt(res['total_trees'])} trees", f"trunk area per hectare {_fmt(res['basal_area_m2_per_ha'])} square metres per hectare", f"volume per hectare {_fmt(res['volume_m3_per_ha'])} cubic metres per hectare", f"total volume {_fmt(res['total_volume_m3'])} cubic metres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_trees"] > 500:
            over += 1
    return f"100 seeded forest stands: {over} with total trees over 500 and {100 - over} at or under it."

TABLES = {'area_ha': [1, 2, 5, 10], 'trees_per_ha': [100, 200, 400, 800], 'dbh_cm': [10, 20, 30, 50], 'height_m': [5, 10, 20, 30], 'form_factor': [0.4, 0.5, 0.6]}

inputs = {'area_ha': 2, 'trees_per_ha': 400, 'dbh_cm': 30, 'height_m': 20, 'form_factor': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

