"""Demo program for the Qubit Calculator Database (qubit-calculator-signature).
Run: python3 demo-qubit-calculator-signature.py
The calculator computes from the numbers given.
"""
# qubit-calculator-signature record 1: What A Qubit Calculator Is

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

def _snap(v):
    # Snap a value within 1e-9 relative of a whole number to that whole
    # number (one-ulp log divergence between Python and Node, e.g. an
    # entropy of exactly one bit, must not straddle a rounding boundary).
    r = round(float(v))
    if abs(float(v) - r) <= 1e-9 * max(1.0, abs(r)):
        return float(r)
    return float(v)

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

def segments(res):
    out = []
    for label, key, unit in SEGMENTS:
        s = label + " " + _fmt(res[key])
        if unit:
            s += " " + unit
        out.append(s)
    return out

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return _describe(inp) + ", gives " + ", ".join(segments(res)) + "."

def reject_line(inp, res):
    return _describe(inp) + ", is rejected: " + res["error"]

def focus_value(res, key):
    return _fmt(res.get(key))

def _seeded100(make_inputs, check, label, over_phrase, under_phrase):
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = make_inputs(rng)
        res = calc_compute(inp)
        if "error" not in res and check(inp, res):
            over += 1
    return f"100 seeded {label}: {over} {over_phrase} and {100 - over} {under_phrase}."


SEGMENTS = [("probability of one", "p1", ""),
            ("expected zeros", "expected_zeros", ""),
            ("expected ones", "expected_ones", ""),
            ("entropy", "entropy_bits", "bits")]

def _describe(inp):
    return ("A qubit with a probability of zero of " + _fmt(inp.get("p0")) +
            ", in a register of " + _fmt(inp.get("qubits")) + " qubits, measured " +
            _fmt(inp.get("measurements")) + " times")

def calc_compute(inp):
    p0 = inp.get("p0")
    n = inp.get("qubits")
    m = inp.get("measurements")
    if not _is_num(p0) or p0 < 0 or p0 > 1:
        return {"error": "The probability of zero must be a number from zero to one."}
    if not _is_whole(n) or n < 1 or n > 30:
        return {"error": "The qubit count must be a whole number from one to thirty."}
    if not _is_whole(m) or m < 0:
        return {"error": "The measurement count must be a whole number zero or larger."}
    p1 = 1.0 - p0
    ez = m * p0
    eo = m * p1
    ent = 0.0
    if 0.0 < p0 < 1.0:
        ent = -p0 * math.log2(p0) - p1 * math.log2(p1)
    ent = _snap(ent)
    return {"p0": p0, "qubits": n, "measurements": m, "p1": _r5(p1),
            "expected_zeros": _r5(ez), "expected_ones": _r5(eo),
            "entropy_bits": _r5(ent)}

def record_equation(inp, res):
    return ("The probability of one is one minus the probability of zero: one minus " +
            _fmt(res["p0"]) + ", is " + _fmt(res["p1"]) + ".")

def step_lines(inp, res):
    return ["A qubit with a probability of zero of 0.25 has a probability of one of 1 minus 0.25, which is 0.75.",
            "Over 1000 measurements the expected zeros are 1000 times 0.25, which is 250, and the expected ones are 1000 times 0.75, which is 750.",
            "The entropy is minus 0.25 times log base two of 0.25, minus 0.75 times log base two of 0.75.",
            "Log base two of 0.25 is minus 2, so the first term is 0.5, and the second term is 0.31128, giving 0.81128 bits."]

def alt_line(inp, res):
    return ("The expected zeros plus the expected ones are " +
            _fmt(res["expected_zeros"] + res["expected_ones"]) +
            ", the same measurement count.")

def alt_agrees(inp, res):
    return abs(res["expected_zeros"] + res["expected_ones"] - res["measurements"]) <= 0.001

def seeded_hundred():
    return _seeded100(
        lambda rng: {"p0": rng.choice([0.1, 0.25, 0.5, 0.75, 0.9]),
                     "qubits": rng.choice([1, 2, 3, 5, 10]),
                     "measurements": rng.choice([100, 1000, 10000])},
        lambda inp, res: res["entropy_bits"] > 0.5,
        "qubits", "with an entropy over half a bit", "at or under it")

inputs = {'p0': 0.25, 'qubits': 3, 'measurements': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

