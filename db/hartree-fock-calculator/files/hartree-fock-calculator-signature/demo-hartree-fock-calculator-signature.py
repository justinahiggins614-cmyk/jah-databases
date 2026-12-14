"""Demo program for the Hartree-Fock Calculator Database (hartree-fock-calculator-signature).
Run: python3 demo-hartree-fock-calculator-signature.py
The calculator computes from the numbers given.
"""
# hartree-fock-calculator-signature record 1: What A Hartree-Fock Calculator Is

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
    electrons = inp.get("electrons")
    basis = inp.get("basis")
    iterations = inp.get("iterations")
    if not _is_whole(electrons) or electrons < 2 or electrons > 100:
        return {"error": "The electrons must be a whole number in its working range."}
    if not _is_whole(basis) or basis < 2 or basis > 100:
        return {"error": "The basis functions must be a whole number in its working range."}
    if not _is_whole(iterations) or iterations < 2 or iterations > 100:
        return {"error": "The iterations must be a whole number in its working range."}
    occupied = _r5(electrons / 2)
    fock_elements = _r5(basis * basis)
    total_energy = _r5(-electrons * (1 + 1 / iterations))
    per_electron = _r5(total_energy / electrons)
    return {"electrons": int(electrons), "basis": int(basis), "iterations": int(iterations), "occupied": occupied, "fock_elements": fock_elements, "total_energy": total_energy, "per_electron": per_electron}
def _inputs_phrase(inp):
    return f"a Hartree-Fock of {_fmt(inp.get('electrons'))} electrons, {_fmt(inp.get('basis'))} functions and {_fmt(inp.get('iterations'))} iterations" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The energy per electron from these inputs is {_fmt(res['per_electron'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The occupied orbitals are {_fmt(inp.get('electrons'))} over two, which is {_fmt(res['occupied'])}." , f"The Fock elements are {_fmt(inp.get('basis'))} times {_fmt(inp.get('basis'))}, which is {_fmt(res['fock_elements'])}." , f"The total energy is minus {_fmt(inp.get('electrons'))} times one plus one over {_fmt(inp.get('iterations'))}, which is {_fmt(res['total_energy'])}." ]
def alt_line(inp, res):
    return f"Check the energy per electron the other way: {_fmt(_r5(res['total_energy'] / res['electrons']))} from the rounded measures, which is the energy per electron." 
def alt_agrees(inp, res):
    return abs(res["per_electron"] - _r5(res['total_energy'] / res['electrons'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"occupied orbitals {_fmt(res['occupied'])}", f"Fock elements {_fmt(res['fock_elements'])}", f"total energy {_fmt(res['total_energy'])}", f"energy per electron {_fmt(res['per_electron'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(2, 101)
        v1 = rng.randrange(2, 101)
        v2 = rng.randrange(2, 101)
        r = calc_compute({"electrons": v0, "basis": v1, "iterations": v2})
        if 'occupied' in r and r['occupied'] > 2:
            over += 1
    return f'100 seeded hartree fock calculators: {over} with more than two occupied orbitals and {100 - over} at or under it.'

inputs = {'electrons': 10, 'basis': 20, 'iterations': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

