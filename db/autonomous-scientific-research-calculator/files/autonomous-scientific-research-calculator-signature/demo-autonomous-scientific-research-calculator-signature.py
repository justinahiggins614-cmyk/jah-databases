"""Demo program for the Autonomous Scientific Research Calculator Database (autonomous-scientific-research-calculator-signature).
Run: python3 demo-autonomous-scientific-research-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-scientific-research-calculator-signature record 1: What An Autonomous Scientific Research Calculator Is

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
    studies = inp.get("studies")
    experiments = inp.get("experiments")
    papers = inp.get("papers")
    discoveries = inp.get("discoveries")
    if not _is_whole(studies) or studies < 2 or studies > 1000:
        return {"error": "The study count must be a whole number from two to one thousand."}
    if not _is_whole(experiments) or experiments < 2 or experiments > 100000:
        return {"error": "The experiment count must be a whole number from two to one hundred thousand."}
    if not _is_whole(papers) or papers < 0 or papers > 10000:
        return {"error": "The paper count must be a whole number from zero to ten thousand."}
    if not _is_whole(discoveries) or discoveries < 0 or discoveries > 1000:
        return {"error": "The discovery count must be a whole number from zero to one thousand."}
    discoveries_per_study = _r5(inp.get("discoveries") / inp.get("studies") if inp.get("studies") > 0 else 0)
    experiments_per_study = _r5(inp.get("experiments") / inp.get("studies") if inp.get("studies") > 0 else 0)
    discovery_rate = _r5(inp.get("discoveries") / inp.get("papers") * 100 if inp.get("papers") > 0 else 0)
    total_outputs = _r5(inp.get("papers") + inp.get("discoveries"))
    return {"studies": studies, "experiments": experiments, "papers": papers, "discoveries": discoveries, "discoveries_per_study": discoveries_per_study, "experiments_per_study": experiments_per_study, "discovery_rate": discovery_rate, "total_outputs": total_outputs}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('studies'))}, {_fmt(inp.get('experiments'))}, {_fmt(inp.get('papers'))}, and {_fmt(inp.get('discoveries'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The discoveries per study is {_fmt(res['discoveries_per_study'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The discoveries per study are the discoveries over the studies, which is {_fmt(res['discoveries_per_study'])}." , f"The experiments per study are the experiments over the studies, which is {_fmt(res['experiments_per_study'])}." , f"The discovery rate is the discoveries over the papers, times one hundred, which is {_fmt(res['discovery_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the discoveries per study times the studies gives {_fmt(_r5(res['discoveries_per_study'] * (inp.get('studies'))))} which is the discovery count." 
def alt_agrees(inp, res):
    return abs(_r5(res['discoveries_per_study'] * (inp.get('studies'))) - (inp.get('discoveries'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"discoveries per study {_fmt(res['discoveries_per_study'])}", f"experiments per study {_fmt(res['experiments_per_study'])}", f"discovery rate {_fmt(res['discovery_rate'])}", f"total outputs {_fmt(res['total_outputs'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'studies': rng.randrange(2, 1001), 'experiments': rng.randrange(2, 100001), 'papers': rng.randrange(0, 10001), 'discoveries': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["discoveries_per_study"] > 0.4:
            over += 1
    return f'100 seeded sets: {over} have a discoveries per study above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'studies': 10, 'experiments': 100, 'papers': 20, 'discoveries': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

