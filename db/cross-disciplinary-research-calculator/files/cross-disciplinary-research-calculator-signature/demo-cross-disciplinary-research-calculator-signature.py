"""Demo program for the Cross Disciplinary Research Calculator Database (cross-disciplinary-research-calculator-signature).
Run: python3 demo-cross-disciplinary-research-calculator-signature.py
The calculator computes from the numbers given.
"""
# cross-disciplinary-research-calculator-signature record 1: What A Cross Disciplinary Research Calculator Is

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
    disciplines = inp.get("disciplines")
    if not _is_whole(disciplines) or disciplines < 1 or disciplines > 100:
        return {"error": "The disciplines must be a whole number from one to one hundred."}
    disciplines = int(disciplines)
    researchers = inp.get("researchers")
    if not _is_whole(researchers) or researchers < 1 or researchers > 10000:
        return {"error": "The researchers must be a whole number from one to ten thousand."}
    researchers = int(researchers)
    papers = inp.get("papers")
    if not _is_whole(papers) or papers < 1 or papers > 100000:
        return {"error": "The papers must be a whole number from one to one hundred thousand."}
    papers = int(papers)
    pairs = _r5(disciplines * (disciplines - 1) / 2)
    researchers_per_discipline = _r5(researchers / disciplines)
    papers_per_researcher = _r5(papers / researchers)
    total_output = _r5(papers + researchers)
    return {"disciplines": disciplines, "researchers": researchers, "papers": papers, "pairs": pairs, "researchers_per_discipline": researchers_per_discipline, "papers_per_researcher": papers_per_researcher, "total_output": total_output}
def _inputs_phrase(inp):
    return f"a cross-disciplinary research calculator of {_fmt(inp.get('disciplines'))} disciplines, {_fmt(inp.get('researchers'))} researchers, and {_fmt(inp.get('papers'))} papers"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pairs are {_fmt(inp.get('disciplines'))} times one less than {_fmt(inp.get('disciplines'))} over two, which is {_fmt(res['pairs'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pairs are {_fmt(inp.get('disciplines'))} times one less than {_fmt(inp.get('disciplines'))} over two, which is {_fmt(res['pairs'])}." , f"The researchers per discipline are {_fmt(inp.get('researchers'))} over {_fmt(inp.get('disciplines'))}, which is {_fmt(res['researchers_per_discipline'])}." , f"The papers per researcher are {_fmt(inp.get('papers'))} over {_fmt(inp.get('researchers'))}, which is {_fmt(res['papers_per_researcher'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the researchers per discipline times the disciplines is {_fmt(_r5(res['researchers_per_discipline'] * res['disciplines']))}, which is the researchers." 
def alt_agrees(inp, res):
    return abs(res["researchers_per_discipline"] * res["disciplines"] - res["researchers"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pairs {_fmt(res['pairs'])}", f"researchers per discipline {_fmt(res['researchers_per_discipline'])}", f"papers per researcher {_fmt(res['papers_per_researcher'])}", f"total output {_fmt(res['total_output'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        disciplines = rng.randrange(1, 101)
        researchers = rng.randrange(1, 10001)
        papers = rng.randrange(1, 100001)
        res = calc_compute({"disciplines": disciplines, "researchers": researchers, "papers": papers})
        if "error" not in res and res["pairs"] > 45.0:
            over += 1
    return f'100 seeded cross-disciplinary research calculators: {over} with pairs over 45 and {100 - over} at or under it.'

inputs = {'disciplines': 10, 'researchers': 100, 'papers': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

