"""Demo program for the Research Collaboration Network Calculator Database (research-collaboration-network-calculator-signature).
Run: python3 demo-research-collaboration-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# research-collaboration-network-calculator-signature record 1: What A Research Collaboration Network Calculator Is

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
    N = inp.get("researchers")
    E = inp.get("collaborations")
    joint = inp.get("joint_papers")
    if not _is_whole(N) or N < 2 or N > 100000:
        return {"error": "The researchers must be a whole number from two to one hundred thousand."}
    if not _is_whole(E) or E < 0 or E > 1000000:
        return {"error": "The collaborations must be a whole number from zero to one million."}
    if not _is_whole(joint) or joint < 0 or joint > 1000000:
        return {"error": "The joint papers must be a whole number from zero to one million."}
    den = _r5(2 * E / (N * (N - 1)))
    deg = _r5(2 * E / N)
    ppc = _r5(joint / E) if E > 0 else 0.0
    return {"researchers": int(N), "collaborations": int(E), "joint_papers": int(joint),
            "network_density": den, "average_degree": deg, "papers_per_collaboration": ppc}
def _inputs_phrase(inp):
    return f"a network of {_fmt(inp.get('researchers'))} researchers with {_fmt(inp.get('collaborations'))} collaborations and {_fmt(inp.get('joint_papers'))} joint papers" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The network density is twice the collaborations over the researchers times one less than the researchers, which is {_fmt(res['network_density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The network density is twice the collaborations {_fmt(inp.get('collaborations'))} over the researchers {_fmt(inp.get('researchers'))} times one less than the researchers, which is {_fmt(res['network_density'])}." , f"The average degree is twice the collaborations {_fmt(inp.get('collaborations'))} over the researchers {_fmt(inp.get('researchers'))}, which is {_fmt(res['average_degree'])}." , f"The papers per collaboration are the joint papers {_fmt(inp.get('joint_papers'))} over the collaborations {_fmt(inp.get('collaborations'))}, which is {_fmt(res['papers_per_collaboration'])}." ]
def alt_line(inp, res):
    return f"Check the average degree the other way: the average degree times the researchers over two is {_fmt(_r5(res['average_degree'] * res['researchers'] / 2))}, which is the collaborations." 
def alt_agrees(inp, res):
    return abs(res["collaborations"] - _r5(res["average_degree"] * res["researchers"] / 2)) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"network density {_fmt(res['network_density'])}", f"average degree {_fmt(res['average_degree'])}", f"papers per collaboration {_fmt(res['papers_per_collaboration'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        N = rng.randrange(2, 100001)
        E = rng.randrange(0, 1000001)
        joint = rng.randrange(0, 1000001)
        if _r5(2 * E / (N * (N - 1))) > 0.5:
            over += 1
    return f'100 seeded networks: {over} with a density over one half and {100 - over} at or under it.'

inputs = {'researchers': 20, 'collaborations': 60, 'joint_papers': 120}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

