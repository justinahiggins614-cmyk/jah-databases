"""Demo program for the Biological Oxygen Demand Calculator Database (biological-oxygen-demand-calculator-signature).
Run: python3 demo-biological-oxygen-demand-calculator-signature.py
The calculator computes from the numbers given.
"""
# biological-oxygen-demand-calculator-signature record 1: What A Biological Oxygen Demand Calculator Is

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
    doi = inp.get("do_initial")
    dof = inp.get("do_final")
    sample = inp.get("sample_ml")
    k = inp.get("decay_rate")
    if not _is_num(doi) or doi < 0 or doi > 20:
        return {"error": "The starting oxygen must be a number from zero to twenty."}
    if not _is_num(dof) or dof < 0 or dof > 20 or dof > doi:
        return {"error": "The final oxygen must be a number from zero to the starting oxygen."}
    if not _is_num(sample) or sample < 1 or sample > 1000:
        return {"error": "The sample size must be a number from one to one thousand."}
    if not _is_num(k) or k < 0.01 or k > 1:
        return {"error": "The decay rate must be a number from one hundredth to one."}
    used = _r5(doi - dof)
    b5 = _r5((doi - dof) * 300 / sample)
    bu = _r5(b5 / (1 - math.exp(-5 * k)))
    return {"do_initial": doi, "do_final": dof, "sample_ml": sample, "decay_rate": k,
            "oxygen_used": used, "bod5": b5, "bod_ultimate": bu}
def _inputs_phrase(inp):
    return f"a sample with starting oxygen {_fmt(inp.get('do_initial'))} and final oxygen {_fmt(inp.get('do_final'))} in a sample of {_fmt(inp.get('sample_ml'))} millilitres at decay rate {_fmt(inp.get('decay_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The five-day demand is the oxygen used scaled by the bottle size over the sample size, which is {_fmt(res['bod5'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The oxygen used is the starting oxygen {_fmt(inp.get('do_initial'))} minus the final oxygen {_fmt(inp.get('do_final'))}, which is {_fmt(res['oxygen_used'])}." , f"The five-day demand scales the oxygen used by the bottle size over the sample size {_fmt(inp.get('sample_ml'))}, which is {_fmt(res['bod5'])}." , f"The ultimate demand divides the five-day demand by one minus the decay over five days, which is {_fmt(res['bod_ultimate'])}." ]
def alt_line(inp, res):
    return f"Check the five-day demand the other way: the ultimate demand times one minus the decay over five days is {_fmt(_r5(res['bod_ultimate'] * (1 - math.exp(-5 * res['decay_rate']))))}, which is the five-day demand." 
def alt_agrees(inp, res):
    return abs(res["bod5"] - _r5(res["bod_ultimate"] * (1 - math.exp(-5 * res["decay_rate"])))) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"oxygen used {_fmt(res['oxygen_used'])}", f"five-day demand {_fmt(res['bod5'])}", f"ultimate demand {_fmt(res['bod_ultimate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        doi = rng.randrange(51, 2001) / 100
        dof = doi * rng.randrange(0, 91) / 100
        sample = rng.randrange(100, 100001) / 100
        k = rng.randrange(1, 101) / 100
        if _r5((doi - dof) * 300 / sample) > 10:
            over += 1
    return f'100 seeded samples: {over} with a five-day demand over ten and {100 - over} at or under it.'

inputs = {'do_initial': 8, 'do_final': 4, 'sample_ml': 100, 'decay_rate': 0.23}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

