"""Demo program for the Chemical Phase Equilibrium Calculator Database (chemical-phase-equilibrium-calculator-signature).
Run: python3 demo-chemical-phase-equilibrium-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-phase-equilibrium-calculator-signature record 1: What A Chemical Phase Equilibrium Calculator Is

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
    dG = inp.get("gibbs_energy_j")
    T = inp.get("temperature_k")
    n0 = inp.get("initial_moles")
    if not _is_num(dG) or dG < -50000 or dG > 50000:
        return {"error": "The Gibbs energy must be a number from minus fifty thousand to fifty thousand."}
    if not _is_num(T) or T < 100 or T > 2000:
        return {"error": "The temperature must be a number from one hundred to two thousand."}
    if not _is_num(n0) or n0 < 0.1 or n0 > 100:
        return {"error": "The initial moles must be a number from one tenth to one hundred."}
    K = _r5(math.exp(-dG / (8.314 * T)))
    X = _r5(K / (1 + K))
    reacted = _r5(n0 * X)
    remaining = _r5(n0 * (1 - X))
    return {"gibbs_energy_j": dG, "temperature_k": T, "initial_moles": n0,
            "equilibrium_constant": K, "conversion": X,
            "reacted_moles": reacted, "remaining_moles": remaining}
def _inputs_phrase(inp):
    return f"a Gibbs energy of {_fmt(inp.get('gibbs_energy_j'))} joules per mole, a temperature of {_fmt(inp.get('temperature_k'))} kelvin, and {_fmt(inp.get('initial_moles'))} initial moles" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The equilibrium constant is {_fmt(res['equilibrium_constant'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The equilibrium constant is the exponential of the negative Gibbs energy over the gas constant times the temperature, which is {_fmt(res['equilibrium_constant'])}." , f"The conversion is the constant over one plus the constant, which is {_fmt(res['conversion'])}." , f"The reacted moles are {_fmt(res['reacted_moles'])}, and the remaining moles are {_fmt(res['remaining_moles'])}." ]
def alt_line(inp, res):
    return f"Check the reacted moles the other way: the initial moles times the conversion is {_fmt(_r5(inp.get('initial_moles') * res['conversion']))}, which is the reacted moles." 
def alt_agrees(inp, res):
    return abs(res["reacted_moles"] - inp.get("initial_moles") * res["conversion"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"equilibrium constant {_fmt(res['equilibrium_constant'])}", f"conversion {_fmt(res['conversion'])}", f"reacted moles {_fmt(res['reacted_moles'])}", f"remaining moles {_fmt(res['remaining_moles'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dG = rng.randrange(-50000, 50001)
        T = rng.randrange(100, 2001)
        K = math.exp(-dG / (8.314 * T))
        if K > 1:
            over += 1
    return f'100 seeded equilibria: {over} favor the products and {100 - over} favor the reactants.'

inputs = {'gibbs_energy_j': -10000, 'temperature_k': 298, 'initial_moles': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

