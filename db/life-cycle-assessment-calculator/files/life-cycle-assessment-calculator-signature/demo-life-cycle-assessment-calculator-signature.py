"""Demo program for the Life-Cycle Assessment Calculator Database (life-cycle-assessment-calculator-signature).
Run: python3 demo-life-cycle-assessment-calculator-signature.py
The calculator computes from the numbers given.
"""
# life-cycle-assessment-calculator-signature record 1: What A Life-Cycle Assessment Calculator Is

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
    mt = inp.get("material")
    en = inp.get("energy")
    fc = inp.get("factor")
    lf = inp.get("lifetime")
    if not _is_num(mt) or mt < 0 or mt > 100000:
        return {"error": "The material mass must be a number from zero to one hundred thousand."}
    if not _is_num(en) or en < 0 or en > 100:
        return {"error": "The energy per kilogram must be a number from zero to one hundred."}
    if not _is_num(fc) or fc < 0 or fc > 10:
        return {"error": "The emission factor must be a number from zero to ten."}
    if not _is_num(lf) or lf < 0 or lf > 100:
        return {"error": "The lifetime must be a number from zero to one hundred."}
    total_energy = _r5(mt * en)
    total_emissions = _r5(total_energy * fc)
    annual = _r5(total_emissions / lf) if lf > 0 else 0
    return {"material": mt, "energy": en, "factor": fc, "lifetime": lf,
            "total_energy": total_energy, "total_emissions": total_emissions, "annual": annual}
def _inputs_phrase(inp):
    return f"a material mass of {_fmt(inp.get('material'))}, an energy per kilogram of {_fmt(inp.get('energy'))}, an emission factor of {_fmt(inp.get('factor'))}, and a lifetime of {_fmt(inp.get('lifetime'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total energy is the material mass times the energy per kilogram, which is {_fmt(res['total_energy'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total energy is the material mass times the energy per kilogram, which is {_fmt(res['total_energy'])}." , f"The total emissions are the total energy times the emission factor, which is {_fmt(res['total_emissions'])}." , f"The annual emissions are the total emissions over the lifetime, which is {_fmt(res['annual'])}." ]
def alt_line(inp, res):
    return f"Check the total emissions the other way: the total energy times the emission factor is {_fmt(_r5(res['total_energy'] * inp.get('factor')))}, which is the total emissions." 
def alt_agrees(inp, res):
    return abs(res["total_emissions"] - _r5(res["total_energy"] * inp["factor"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total energy {_fmt(res['total_energy'])}", f"total emissions {_fmt(res['total_emissions'])}", f"annual emissions {_fmt(res['annual'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'material': 1000, 'energy': 10, 'factor': 0.05, 'lifetime': 20}
    ref = calc_compute(tb)['total_energy']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'material': round(rng.uniform(0, 100000), 2), 'energy': round(rng.uniform(0, 100), 2), 'factor': round(rng.uniform(0, 10), 2), 'lifetime': rng.randrange(0, 101)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['total_energy'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a total energy above the textbook set and {100 - over} give one at or below it.'

inputs = {'material': 1000, 'energy': 10, 'factor': 0.05, 'lifetime': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

