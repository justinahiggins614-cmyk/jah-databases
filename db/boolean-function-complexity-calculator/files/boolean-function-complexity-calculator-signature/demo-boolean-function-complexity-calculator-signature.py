"""Demo program for the Boolean Function Complexity Calculator Database (boolean-function-complexity-calculator-signature).
Run: python3 demo-boolean-function-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# boolean-function-complexity-calculator-signature record 1: What A Boolean Function Complexity Calculator Is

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
    vars = inp.get("vars")
    terms = inp.get("terms")
    clauses = inp.get("clauses")
    literals = inp.get("literals")
    if not _is_whole(vars) or vars < 1 or vars > 4:
        return {"error": "The variable count must be a whole number from one to four."}
    if not _is_whole(terms) or terms < 1 or terms > 100:
        return {"error": "The term count must be a whole number from one to one hundred."}
    if not _is_whole(clauses) or clauses < 1 or clauses > 100:
        return {"error": "The clause count must be a whole number from one to one hundred."}
    if not _is_whole(literals) or literals < 1 or literals > 1000:
        return {"error": "The literal count must be a whole number from one to one thousand."}
    assignments = _r5(2 ** inp.get("vars"))
    functions = _r5(2 ** (2 ** inp.get("vars")))
    literals_per_clause = _r5(inp.get("literals") / inp.get("clauses") if inp.get("clauses") > 0 else 0)
    terms_per_var = _r5(inp.get("terms") / inp.get("vars") if inp.get("vars") > 0 else 0)
    return {"vars": vars, "terms": terms, "clauses": clauses, "literals": literals, "assignments": assignments, "functions": functions, "literals_per_clause": literals_per_clause, "terms_per_var": terms_per_var}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('vars'))}, {_fmt(inp.get('terms'))}, {_fmt(inp.get('clauses'))}, and {_fmt(inp.get('literals'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The assignments is {_fmt(res['assignments'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The assignments are two raised to the variables, which is {_fmt(res['assignments'])}." , f"The functions are two raised to the assignments, which is {_fmt(res['functions'])}." , f"The literals per clause are the literals over the clauses, which is {_fmt(res['literals_per_clause'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the assignments times two gives {_fmt(_r5(res['assignments'] * (2)))} which is two raised to one more than the variables." 
def alt_agrees(inp, res):
    return abs(_r5(res['assignments'] * (2)) - (2 ** (inp.get('vars') + 1))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"assignments {_fmt(res['assignments'])}", f"functions {_fmt(res['functions'])}", f"literals per clause {_fmt(res['literals_per_clause'])}", f"terms per variable {_fmt(res['terms_per_var'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'vars': rng.randrange(1, 5), 'terms': rng.randrange(1, 101), 'clauses': rng.randrange(1, 101), 'literals': rng.randrange(1, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["assignments"] > 4.0:
            over += 1
    return f'100 seeded sets: {over} have a assignments above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'vars': 2, 'terms': 10, 'clauses': 4, 'literals': 24}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

