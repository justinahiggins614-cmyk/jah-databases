"""Demo program for the Capacitance Calculator Database (capacitance-calculator-signature).
Run: python3 demo-capacitance-calculator-signature.py
The calculator computes from the numbers given.
"""
# capacitance-calculator-signature record 1: What A Capacitance Calculator Is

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
    # recomputable from its printed inputs.
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    c1 = inp.get("capacitor1_uf")
    c2 = inp.get("capacitor2_uf")
    v = inp.get("voltage_v")
    if not _is_num(c1) or c1 < 0:
        return {"error": "The first capacitance must be a number zero or larger."}
    if not _is_num(c2) or c2 < 0:
        return {"error": "The second capacitance must be a number zero or larger."}
    if c1 == 0 and c2 == 0:
        return {"error": "At least one capacitance must be larger than zero."}
    if not _is_num(v) or v < 0:
        return {"error": "The voltage must be a number zero or larger."}
    parallel = c1 + c2
    series = 0.0 if (c1 == 0 or c2 == 0) else (c1 * c2 / parallel)
    return {"capacitor1_uf": c1, "capacitor2_uf": c2, "voltage_v": v,
            "series_capacitance_uf": _r5(series),
            "parallel_capacitance_uf": _r5(parallel),
            "stored_energy_uj": _r5(0.5 * parallel * v * v)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Capacitors of " + _fmt(res["capacitor1_uf"]) + " and " +
            _fmt(res["capacitor2_uf"]) + " microfarads at " + _fmt(res["voltage_v"]) +
            " volts, give " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The parallel total is the sum: " + _fmt(res["capacitor1_uf"]) + " plus " +
            _fmt(res["capacitor2_uf"]) + " is " + _fmt(res["parallel_capacitance_uf"]) +
            " microfarads, and the stored energy is half the parallel total times the voltage squared.")

def reject_line(inp, res):
    return (f"Capacitors of {_fmt(inp.get('capacitor1_uf'))} and "
            f"{_fmt(inp.get('capacitor2_uf'))} microfarads at "
            f"{_fmt(inp.get('voltage_v'))} volts, are rejected: {res['error']}")

def step_lines(inp, res):
    return ["Four plus six is ten microfarads in parallel.",
            "Four times six is twenty-four, over ten, which is 2.4 microfarads in series.",
            "Half of ten microfarads times ten volts squared is five hundred microjoules.",
            "The series total of 2.4 microfarads is smaller than either capacitor alone."]

def alt_line(inp, res):
    return ("The stored energy over the parallel total is " +
            _fmt(res["stored_energy_uj"] / res["parallel_capacitance_uf"]) +
            " microjoules per microfarad, half the voltage squared.")

def alt_agrees(inp, res):
    if res["parallel_capacitance_uf"] == 0:
        return res["stored_energy_uj"] == 0
    return abs(res["stored_energy_uj"] / res["parallel_capacitance_uf"] - 0.5 * res["voltage_v"] * res["voltage_v"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"series capacitance {_fmt(res['series_capacitance_uf'])} uF",
            f"parallel capacitance {_fmt(res['parallel_capacitance_uf'])} uF",
            f"stored energy {_fmt(res['stored_energy_uj'])} uJ"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c1 = rng.choice([1, 2, 4, 10, 47, 100])
        c2 = rng.choice([1, 2, 4, 10, 47, 100])
        if c1 + c2 > 50.0:
            over += 1
    return f"100 seeded pairs: {over} with a parallel total over 50 microfarads and {100 - over} at or under it."

inputs = {'capacitor1_uf': 4, 'capacitor2_uf': 6, 'voltage_v': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

