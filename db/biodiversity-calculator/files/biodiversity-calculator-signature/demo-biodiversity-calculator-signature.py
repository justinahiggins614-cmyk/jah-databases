"""Demo program for the Biodiversity Calculator Database (biodiversity-calculator-signature).
Run: python3 demo-biodiversity-calculator-signature.py
The calculator computes from the numbers given.
"""
# biodiversity-calculator-signature record 1: What A Biodiversity Calculator Is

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
    v = inp.get("species_a")
    if not _is_whole(v) or v < 0 or v > 100000:
        return {"error": "The first kind count must be a whole number zero or larger."}
    species_a = int(v)
    v = inp.get("species_b")
    if not _is_whole(v) or v < 0 or v > 100000:
        return {"error": "The second kind count must be a whole number zero or larger."}
    species_b = int(v)
    v = inp.get("species_c")
    if not _is_whole(v) or v < 0 or v > 100000:
        return {"error": "The third kind count must be a whole number zero or larger."}
    species_c = int(v)
    v = inp.get("species_d")
    if not _is_whole(v) or v < 0 or v > 100000:
        return {"error": "The fourth kind count must be a whole number zero or larger."}
    species_d = int(v)

    total_individuals = species_a + species_b + species_c + species_d
    species_richness = (1 if species_a > 0 else 0) + (1 if species_b > 0 else 0) + (1 if species_c > 0 else 0) + (1 if species_d > 0 else 0)
    shannon_index = 0.0
    simpson_index = 0.0
    if total_individuals > 0:
        _ps = [species_a / total_individuals, species_b / total_individuals, species_c / total_individuals, species_d / total_individuals]
        shannon_index = -sum(_p * math.log(_p) for _p in _ps if _p > 0)
        simpson_index = 1.0 - sum(_p * _p for _p in _ps)

    res = {"species_a": species_a, "species_b": species_b, "species_c": species_c, "species_d": species_d}
    res["total_individuals"] = _r5(total_individuals)
    res["species_richness"] = _r5(species_richness)
    res["shannon_index"] = _r5(shannon_index)
    res["simpson_index"] = _r5(simpson_index)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("first kind count " + _fmt(res["species_a"]) + " beings")
    parts.append("second kind count " + _fmt(res["species_b"]) + " beings")
    parts.append("third kind count " + _fmt(res["species_c"]) + " beings")
    parts.append("fourth kind count " + _fmt(res["species_d"]) + " beings")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("first kind count " + _fmt(inp.get("species_a")) + " beings")
    parts.append("second kind count " + _fmt(inp.get("species_b")) + " beings")
    parts.append("third kind count " + _fmt(inp.get("species_c")) + " beings")
    parts.append("fourth kind count " + _fmt(inp.get("species_d")) + " beings")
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
    return [f"total count {_fmt(res['total_individuals'])} beings", f"species richness {_fmt(res['species_richness'])} kinds", f"Shannon index {_fmt(res['shannon_index'])} index points", f"Simpson index {_fmt(res['simpson_index'])} index points"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_individuals"] > 50:
            over += 1
    return f"100 seeded species counts: {over} with total count over 50 and {100 - over} at or under it."

TABLES = {'species_a': [0, 10, 20, 50, 100], 'species_b': [0, 10, 20, 50, 100], 'species_c': [0, 10, 20, 50, 100], 'species_d': [0, 10, 20, 50, 100]}

inputs = {'species_a': 10, 'species_b': 20, 'species_c': 30, 'species_d': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

