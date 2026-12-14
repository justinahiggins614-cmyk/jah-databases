"""Demo program for the Space-Based Manufacturing Calculator Database (space-based-manufacturing-calculator-signature).
Run: python3 demo-space-based-manufacturing-calculator-signature.py
The calculator computes from the numbers given.
"""
# space-based-manufacturing-calculator-signature record 1: What A Space-Based Manufacturing Calculator Is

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
    batches = inp.get("batches")
    units = inp.get("units")
    defects = inp.get("defects")
    if not _is_whole(factories) or factories < 2 or factories > 1000:
        return {"error": "The factory count must be a whole number from two to one thousand."}
    if not _is_whole(batches) or batches < 2 or batches > 10000:
        return {"error": "The batch count must be a whole number from two to ten thousand."}
    if not _is_whole(units) or units < 2 or units > 1000000:
        return {"error": "The unit count must be a whole number from two to one million."}
    if not _is_whole(defects) or defects < 0 or defects > 10000:
        return {"error": "The defect count must be a whole number from zero to ten thousand."}
    units_per_batch = _r5(inp.get("units") / inp.get("batches") if inp.get("batches") > 0 else 0)
    batches_per_factory = _r5(inp.get("batches") / inp.get("factories") if inp.get("factories") > 0 else 0)
    defect_rate = _r5(inp.get("defects") / inp.get("units") * 100 if inp.get("units") > 0 else 0)
    total_made = _r5(inp.get("units") + inp.get("defects"))
    return {"factories": factories, "batches": batches, "units": units, "defects": defects, "units_per_batch": units_per_batch, "batches_per_factory": batches_per_factory, "defect_rate": defect_rate, "total_made": total_made}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('factories'))}, {_fmt(inp.get('batches'))}, {_fmt(inp.get('units'))}, and {_fmt(inp.get('defects'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The units per batch is {_fmt(res['units_per_batch'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The units per batch are the units over the batches, which is {_fmt(res['units_per_batch'])}." , f"The batches per factory are the batches over the factories, which is {_fmt(res['batches_per_factory'])}." , f"The defect rate is the defects over the units, times one hundred, which is {_fmt(res['defect_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the units per batch times the batches gives {_fmt(_r5(res['units_per_batch'] * (inp.get('batches'))))} which is the unit count." 
def alt_agrees(inp, res):
    return abs(_r5(res['units_per_batch'] * (inp.get('batches'))) - (inp.get('units'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"units per batch {_fmt(res['units_per_batch'])}", f"batches per factory {_fmt(res['batches_per_factory'])}", f"defect rate {_fmt(res['defect_rate'])}", f"total made {_fmt(res['total_made'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'factories': rng.randrange(2, 1001), 'batches': rng.randrange(2, 10001), 'units': rng.randrange(2, 1000001), 'defects': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["units_per_batch"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a units per batch above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'factories': 10, 'batches': 100, 'units': 1000, 'defects': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

