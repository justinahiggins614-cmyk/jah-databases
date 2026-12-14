"""Demo program for the Quantum Field Theory Calculator Database (quantum-field-theory-calculator-signature).
Run: python3 demo-quantum-field-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-field-theory-calculator-signature record 1: What A Quantum Field Theory Calculator Is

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
    mass = inp.get("mass")
    momentum = inp.get("momentum")
    coupling = inp.get("coupling")
    if not _is_num(mass) or mass < 0.1 or mass > 100:
        return {"error": "The mass must be a number in its working range."}
    if not _is_num(momentum) or momentum < 0 or momentum > 100:
        return {"error": "The momentum must be a number in its working range."}
    if not _is_num(coupling) or coupling < 0.01 or coupling > 10:
        return {"error": "The coupling must be a number in its working range."}
    energy = _r5(math.sqrt(pow(momentum, 2) + pow(mass, 2)))
    compton = _r5(1 / mass)
    cross = _r5(coupling * coupling / energy)
    propagator = _r5(1 / (energy * energy))
    return {"mass": mass, "momentum": momentum, "coupling": coupling, "energy": energy, "compton": compton, "cross": cross, "propagator": propagator}
def _inputs_phrase(inp):
    return f"a quantum field theory of {_fmt(inp.get('mass'))} units, {_fmt(inp.get('momentum'))} units and {_fmt(inp.get('coupling'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The propagator from these inputs is {_fmt(res['propagator'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The energy is the square root of {_fmt(inp.get('momentum'))} squared plus {_fmt(inp.get('mass'))} squared, which is {_fmt(res['energy'])}." , f"The Compton length is one over {_fmt(inp.get('mass'))}, which is {_fmt(res['compton'])}." , f"The cross section is {_fmt(inp.get('coupling'))} squared over {_fmt(res['energy'])}, which is {_fmt(res['cross'])}." ]
def alt_line(inp, res):
    return f"Check the propagator the other way: {_fmt(_r5(1 / (res['energy'] * res['energy'])))} from the rounded measures, which is the propagator." 
def alt_agrees(inp, res):
    return abs(res["propagator"] - _r5(1 / (res['energy'] * res['energy']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"energy {_fmt(res['energy'])}", f"Compton length {_fmt(res['compton'])}", f"cross section {_fmt(res['cross'])}", f"propagator {_fmt(res['propagator'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 10001) / 100
        v1 = rng.randrange(0, 10001) / 100
        v2 = rng.randrange(1, 1001) / 100
        r = calc_compute({"mass": v0, "momentum": v1, "coupling": v2})
        if 'energy' in r and r['energy'] > 1:
            over += 1
    return f'100 seeded quantum field theory calculators: {over} with an energy over one and {100 - over} at or under it.'

inputs = {'mass': 3, 'momentum': 4, 'coupling': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

