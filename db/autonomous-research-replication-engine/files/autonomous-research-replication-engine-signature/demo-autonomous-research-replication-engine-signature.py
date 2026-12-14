"""Demo program for the Autonomous Research Replication Engine Database (autonomous-research-replication-engine-signature).
Run: python3 demo-autonomous-research-replication-engine-signature.py
The calculator computes from the numbers given.
"""
# autonomous-research-replication-engine-signature record 1: What An Autonomous Research Replication Engine Is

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
    replications = inp.get("replications")
    labs = inp.get("labs")
    reproduced = inp.get("reproduced")
    if not _is_whole(studies) or studies < 2 or studies > 10000:
        return {"error": "The study count must be a whole number from two to ten thousand."}
    if not _is_whole(replications) or replications < 2 or replications > 10000:
        return {"error": "The replication count must be a whole number from two to ten thousand."}
    if not _is_whole(labs) or labs < 2 or labs > 1000:
        return {"error": "The lab count must be a whole number from two to one thousand."}
    if not _is_whole(reproduced) or reproduced < 0 or reproduced > 10000:
        return {"error": "The reproduced count must be a whole number from zero to ten thousand."}
    replications_per_study = _r5(inp.get("replications") / inp.get("studies") if inp.get("studies") > 0 else 0)
    labs_per_study = _r5(inp.get("labs") / inp.get("studies") if inp.get("studies") > 0 else 0)
    reproduce_rate = _r5(inp.get("reproduced") / inp.get("replications") * 100 if inp.get("replications") > 0 else 0)
    total_trials = _r5(inp.get("studies") + inp.get("replications"))
    return {"studies": studies, "replications": replications, "labs": labs, "reproduced": reproduced, "replications_per_study": replications_per_study, "labs_per_study": labs_per_study, "reproduce_rate": reproduce_rate, "total_trials": total_trials}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('studies'))}, {_fmt(inp.get('replications'))}, {_fmt(inp.get('labs'))}, and {_fmt(inp.get('reproduced'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The replications per study is {_fmt(res['replications_per_study'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The replications per study are the replications over the studies, which is {_fmt(res['replications_per_study'])}." , f"The labs per study are the labs over the studies, which is {_fmt(res['labs_per_study'])}." , f"The reproduce rate is the reproduced over the replications, times one hundred, which is {_fmt(res['reproduce_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the replications per study times the studies gives {_fmt(_r5(res['replications_per_study'] * (inp.get('studies'))))} which is the replication count." 
def alt_agrees(inp, res):
    return abs(_r5(res['replications_per_study'] * (inp.get('studies'))) - (inp.get('replications'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"replications per study {_fmt(res['replications_per_study'])}", f"labs per study {_fmt(res['labs_per_study'])}", f"reproduce rate {_fmt(res['reproduce_rate'])}", f"total trials {_fmt(res['total_trials'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'studies': rng.randrange(2, 10001), 'replications': rng.randrange(2, 10001), 'labs': rng.randrange(2, 1001), 'reproduced': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["replications_per_study"] > 2.0:
            over += 1
    return f'100 seeded sets: {over} have a replications per study above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'studies': 20, 'replications': 40, 'labs': 10, 'reproduced': 32}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

