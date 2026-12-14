"""Demo program for the Quantum Circuit Calculator Database (quantum-circuit-calculator-signature).
Run: python3 demo-quantum-circuit-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-circuit-calculator-signature record 1: What A Quantum Circuit Calculator Is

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


SEGMENTS = [("total gates", "total_gates", ""),
            ("states", "state_count", ""),
            ("gate density", "gate_density", "per layer"),
            ("good gates", "expected_good_gates", "")]

def _describe(inp):
    return ("A quantum circuit on " + _fmt(inp.get("qubits")) + " qubits with " +
            _fmt(inp.get("single_gates")) + " single gates and " +
            _fmt(inp.get("two_gates")) + " two-qubit gates, depth " +
            _fmt(inp.get("depth")) + ", at a fidelity of " +
            _fmt(inp.get("fidelity_pct")) + " percent")

def calc_compute(inp):
    n = inp.get("qubits")
    sg = inp.get("single_gates")
    tg = inp.get("two_gates")
    depth = inp.get("depth")
    fid = inp.get("fidelity_pct")
    if not _is_whole(n) or n < 1 or n > 30:
        return {"error": "The qubit count must be a whole number from one to thirty."}
    if not _is_whole(sg) or sg < 0:
        return {"error": "The single gate count must be a whole number zero or larger."}
    if not _is_whole(tg) or tg < 0:
        return {"error": "The two-qubit gate count must be a whole number zero or larger."}
    if not _is_whole(depth) or depth < 1:
        return {"error": "The depth must be a whole number of one or more."}
    if not _is_num(fid) or fid < 0 or fid > 100:
        return {"error": "The fidelity must be a number from zero to one hundred."}
    total = sg + tg
    states = 2 ** n
    density = total / depth
    good = total * fid / 100.0
    return {"qubits": n, "single_gates": sg, "two_gates": tg, "depth": depth,
            "fidelity_pct": fid, "total_gates": total, "state_count": states,
            "gate_density": _r5(density), "expected_good_gates": _r5(good)}

def record_equation(inp, res):
    return ("The total gates are the single gates plus the two-qubit gates: " +
            _fmt(res["single_gates"]) + " plus " + _fmt(res["two_gates"]) +
            ", is " + _fmt(res["total_gates"]) + ".")

def step_lines(inp, res):
    return ["A circuit with 12 single gates and 6 two-qubit gates has 12 plus 6, which is 18 gates in all.",
            "A register of 4 qubits has two to the power of 4 states, which is 16 states.",
            "The gate density is 18 over a depth of 8, which is 2.25 per layer.",
            "The expected good gates are 18 times 99.9, over 100, which is 17.982."]

def alt_line(inp, res):
    return ("The gate density times the depth is " +
            _fmt(res["gate_density"] * res["depth"]) +
            ", the same total gate count.")

def alt_agrees(inp, res):
    return abs(res["gate_density"] * res["depth"] - res["total_gates"]) <= 0.01

def seeded_hundred():
    return _seeded100(
        lambda rng: {"qubits": rng.choice([1, 2, 4, 5, 8, 10]),
                     "single_gates": rng.choice([0, 5, 10, 20, 50]),
                     "two_gates": rng.choice([0, 3, 6, 10, 25]),
                     "depth": rng.choice([1, 2, 4, 8, 10]),
                     "fidelity_pct": rng.choice([90, 95, 99, 99.9, 100])},
        lambda inp, res: res["total_gates"] > 10,
        "circuits", "with more than ten gates", "at or under it")

inputs = {'qubits': 4, 'single_gates': 12, 'two_gates': 6, 'depth': 8, 'fidelity_pct': 99.9}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

