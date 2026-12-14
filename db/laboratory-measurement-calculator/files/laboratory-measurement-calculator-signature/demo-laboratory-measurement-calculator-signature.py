"""Demo program for the Laboratory Measurement Calculator Database (laboratory-measurement-calculator-signature).
Run: python3 demo-laboratory-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# laboratory-measurement-calculator-signature record 1: What A Laboratory Measurement Calculator Is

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
    v = inp.get("concentration_mg_dl")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The concentration must be a number zero or larger."}
    concentration_mg_dl = v
    v = inp.get("molecular_weight")
    if not _is_num(v) or v < 0.01 or v > 100000:
        return {"error": "The molecular weight must be a number larger than zero."}
    molecular_weight = v
    v = inp.get("sample_volume_ml")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The sample volume must be a number zero or larger."}
    sample_volume_ml = v
    v = inp.get("dilution_factor")
    if not _is_num(v) or v < 0.1 or v > 10000:
        return {"error": "The dilution factor must be a number from one tenth to ten thousand."}
    dilution_factor = v

    concentration_mmol_l = concentration_mg_dl * 10.0 / molecular_weight
    total_amount_mg = concentration_mg_dl / 100.0 * sample_volume_ml
    diluted_concentration_mg_dl = concentration_mg_dl / dilution_factor
    total_amount_umol = concentration_mmol_l * sample_volume_ml

    res = {"concentration_mg_dl": concentration_mg_dl, "molecular_weight": molecular_weight, "sample_volume_ml": sample_volume_ml, "dilution_factor": dilution_factor}
    res["concentration_mmol_l"] = _r5(concentration_mmol_l)
    res["total_amount_mg"] = _r5(total_amount_mg)
    res["diluted_concentration_mg_dl"] = _r5(diluted_concentration_mg_dl)
    res["total_amount_umol"] = _r5(total_amount_umol)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("concentration " + _fmt(res["concentration_mg_dl"]) + " milligrams per decilitre")
    parts.append("molecular weight " + _fmt(res["molecular_weight"]) + " grams per mole")
    parts.append("sample volume " + _fmt(res["sample_volume_ml"]) + " millilitres")
    parts.append("dilution factor " + _fmt(res["dilution_factor"]) + " times")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("concentration " + _fmt(inp.get("concentration_mg_dl")) + " milligrams per decilitre")
    parts.append("molecular weight " + _fmt(inp.get("molecular_weight")) + " grams per mole")
    parts.append("sample volume " + _fmt(inp.get("sample_volume_ml")) + " millilitres")
    parts.append("dilution factor " + _fmt(inp.get("dilution_factor")) + " times")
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
    return [f"concentration {_fmt(res['concentration_mmol_l'])} millimoles per litre", f"total amount {_fmt(res['total_amount_mg'])} milligrams", f"diluted concentration {_fmt(res['diluted_concentration_mg_dl'])} milligrams per decilitre", f"total amount {_fmt(res['total_amount_umol'])} micromoles"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["concentration_mmol_l"] > 5:
            over += 1
    return f"100 seeded laboratory measurements: {over} with concentration over 5 and {100 - over} at or under it."

TABLES = {'concentration_mg_dl': [0, 45, 90, 180], 'molecular_weight': [18.02, 180.16, 342.3, 1000], 'sample_volume_ml': [1, 5, 10, 100], 'dilution_factor': [1, 2, 10, 100]}

inputs = {'concentration_mg_dl': 90, 'molecular_weight': 180.16, 'sample_volume_ml': 5, 'dilution_factor': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

