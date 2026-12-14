"""Demo program for the Monte Carlo Mission Risk Calculator Database (monte-carlo-mission-risk-calculator-signature).
Run: python3 demo-monte-carlo-mission-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# monte-carlo-mission-risk-calculator-signature record 1: What A Monte Carlo Mission Risk Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    trials = inp.get("trials")
    if not _is_whole(trials) or trials < 100 or trials > 1000000:
        return {"error": "The trials must be a whole number from one hundred to one million."}
    failures = inp.get("failures")
    if not _is_whole(failures) or failures < 0 or failures > 100000:
        return {"error": "The failures must be a whole number from zero to one hundred thousand."}
    cost = inp.get("cost")
    if not _is_whole(cost) or cost < 1 or cost > 1000000:
        return {"error": "The cost per failure must be a whole number from one to one million."}
    mission_cost = inp.get("mission_cost")
    if not _is_whole(mission_cost) or mission_cost < 1000 or mission_cost > 100000000:
        return {"error": "The mission cost must be a whole number from one thousand to one hundred million."}
    failure_rate = _r5(failures / trials)
    expected_failures = _r5(trials * failure_rate)
    expected_loss = _r5(expected_failures * cost)
    risk_pct = _r5(failure_rate * 100)
    return {"trials": int(trials), "failures": int(failures), "cost": int(cost), "mission_cost": int(mission_cost), "failure_rate": failure_rate, "expected_failures": expected_failures, "expected_loss": expected_loss, "risk_pct": risk_pct}
def _inputs_phrase(inp):
    return f"a monte carlo mission risk calculator with trials {_fmt(inp.get('trials'))} trials, failures {_fmt(inp.get('failures'))} failures, cost per failure {_fmt(inp.get('cost'))} currency and mission cost {_fmt(inp.get('mission_cost'))} currency"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The failure rate is the failures over the trials, which is {_fmt(res['failure_rate'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The failure rate is the failures over the trials, which is {_fmt(res['failure_rate'])}.", f"The expected failures is the trials times the failure rate, which is {_fmt(res['expected_failures'])}.", f"The expected loss is the expected failures times the cost per failure, which is {_fmt(res['expected_loss'])}."]
def alt_line(inp, res):
    return f"Check the expected loss the other way: the expected failures times the cost per failure, which is {_fmt(_r5(res['expected_failures'] * res['cost']))}."
def alt_agrees(inp, res):
    return abs(res['expected_loss'] - (_r5(res['expected_failures'] * res['cost']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"failure rate {_fmt(res['failure_rate'])}", f"expected failures {_fmt(res['expected_failures'])}", f"expected loss {_fmt(res['expected_loss'])}", f"risk percent {_fmt(res['risk_pct'])}"]
def seeded_hundred():
    rng = random.Random(1367)
    over = 0
    for _ in range(100):
        trials = rng.randrange(100, 1000001)
        failures = rng.randrange(0, 100001)
        cost = rng.randrange(1, 1000001)
        mission_cost = rng.randrange(1000, 100000001)
        s = calc_compute({'trials': trials, 'failures': failures, 'cost': cost, 'mission_cost': mission_cost})
        if s['failure_rate'] > 0.005:
            over += 1
    return f'100 seeded monte carlo mission risk calculators: {over} with failure rate over five thousandths and {100 - over} at or under it.'

inputs = {'trials': 10000, 'failures': 100, 'cost': 5000, 'mission_cost': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

