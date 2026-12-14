"""Demo program for the Biomass Calculator Database (biomass-calculator-signature).
Run: python3 demo-biomass-calculator-signature.py
The calculator computes from the numbers given.
"""
# biomass-calculator-signature record 1: What A Biomass Calculator Is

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
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The ground area must be a number zero or larger."}
    area_ha = v
    v = inp.get("biomass_per_ha_tonnes")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The plant weight of one hectare must be a number zero or larger."}
    biomass_per_ha_tonnes = v
    v = inp.get("carbon_fraction")
    if not _is_num(v) or v < 0 or v > 1:
        return {"error": "The carbon share must be a number from zero to one."}
    carbon_fraction = v
    v = inp.get("moisture_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The water share must be a number from zero to one hundred."}
    moisture_percent = v

    total_biomass_tonnes = area_ha * biomass_per_ha_tonnes
    dry_biomass_tonnes = total_biomass_tonnes * (1.0 - moisture_percent / 100.0)
    carbon_tonnes = dry_biomass_tonnes * carbon_fraction
    co2_tonnes = carbon_tonnes * 44.0 / 12.0

    res = {"area_ha": area_ha, "biomass_per_ha_tonnes": biomass_per_ha_tonnes, "carbon_fraction": carbon_fraction, "moisture_percent": moisture_percent}
    res["total_biomass_tonnes"] = _r5(total_biomass_tonnes)
    res["dry_biomass_tonnes"] = _r5(dry_biomass_tonnes)
    res["carbon_tonnes"] = _r5(carbon_tonnes)
    res["co2_tonnes"] = _r5(co2_tonnes)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("ground area " + _fmt(res["area_ha"]) + " hectares")
    parts.append("plant weight of one hectare " + _fmt(res["biomass_per_ha_tonnes"]) + " tonnes per hectare")
    parts.append("carbon share " + _fmt(res["carbon_fraction"]) + " share")
    parts.append("water share " + _fmt(res["moisture_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("ground area " + _fmt(inp.get("area_ha")) + " hectares")
    parts.append("plant weight of one hectare " + _fmt(inp.get("biomass_per_ha_tonnes")) + " tonnes per hectare")
    parts.append("carbon share " + _fmt(inp.get("carbon_fraction")) + " share")
    parts.append("water share " + _fmt(inp.get("moisture_percent")) + " percent")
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
    return [f"total biomass {_fmt(res['total_biomass_tonnes'])} tonnes", f"dry biomass {_fmt(res['dry_biomass_tonnes'])} tonnes", f"carbon {_fmt(res['carbon_tonnes'])} tonnes", f"carbon dioxide {_fmt(res['co2_tonnes'])} tonnes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_biomass_tonnes"] > 100:
            over += 1
    return f"100 seeded biomass totals: {over} with total biomass over 100 and {100 - over} at or under it."

TABLES = {'area_ha': [1, 5, 10, 50], 'biomass_per_ha_tonnes': [5, 10, 20, 50], 'carbon_fraction': [0.4, 0.45, 0.5, 0.6], 'moisture_percent': [0, 10, 20, 50]}

inputs = {'area_ha': 10, 'biomass_per_ha_tonnes': 20, 'carbon_fraction': 0.5, 'moisture_percent': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

