"""Demo program for the Molecular Manufacturing Feasibility Calculator Database (molecular-manufacturing-feasibility-calculator-signature).
Run: python3 demo-molecular-manufacturing-feasibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# molecular-manufacturing-feasibility-calculator-signature record 1: What A Molecular Manufacturing Feasibility Calculator Is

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
    factories = inp.get("factories")
    assemblers = inp.get("assemblers")
    products = inp.get("products")
    feasible = inp.get("feasible")
    if not _is_whole(factories) or factories < 2 or factories > 100:
        return {"error": "The factory count must be a whole number from two to one hundred."}
    if not _is_whole(assemblers) or assemblers < 2 or assemblers > 10000:
        return {"error": "The assembler count must be a whole number from two to ten thousand."}
    if not _is_whole(products) or products < 0 or products > 100000:
        return {"error": "The product count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(feasible) or feasible < 0 or feasible > 10000:
        return {"error": "The feasible count must be a whole number from zero to ten thousand."}
    assemblers_per_factory = _r5(inp.get("assemblers") / inp.get("factories") if inp.get("factories") > 0 else 0)
    products_per_assembler = _r5(inp.get("products") / inp.get("assemblers") if inp.get("assemblers") > 0 else 0)
    feasible_share = _r5(inp.get("feasible") / inp.get("products") * 100 if inp.get("products") > 0 else 0)
    total_units = _r5(inp.get("factories") + inp.get("assemblers"))
    return {"factories": factories, "assemblers": assemblers, "products": products, "feasible": feasible, "assemblers_per_factory": assemblers_per_factory, "products_per_assembler": products_per_assembler, "feasible_share": feasible_share, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('factories'))}, {_fmt(inp.get('assemblers'))}, {_fmt(inp.get('products'))}, and {_fmt(inp.get('feasible'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The assemblers per factory is {_fmt(res['assemblers_per_factory'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The assemblers per factory are the assemblers over the factories, which is {_fmt(res['assemblers_per_factory'])}." , f"The products per assembler are the products over the assemblers, which is {_fmt(res['products_per_assembler'])}." , f"The feasible share is the feasible over the products, times one hundred, which is {_fmt(res['feasible_share'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the assemblers per factory times the factories gives {_fmt(_r5(res['assemblers_per_factory'] * (inp.get('factories'))))} which is the assembler count." 
def alt_agrees(inp, res):
    return abs(_r5(res['assemblers_per_factory'] * (inp.get('factories'))) - (inp.get('assemblers'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"assemblers per factory {_fmt(res['assemblers_per_factory'])}", f"products per assembler {_fmt(res['products_per_assembler'])}", f"feasible share {_fmt(res['feasible_share'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'factories': rng.randrange(2, 101), 'assemblers': rng.randrange(2, 10001), 'products': rng.randrange(0, 100001), 'feasible': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["assemblers_per_factory"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a assemblers per factory above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'factories': 10, 'assemblers': 1000, 'products': 50000, 'feasible': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

