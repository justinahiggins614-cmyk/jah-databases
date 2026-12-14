"""Demo program for the Deterministic Verification Calculator Database (deterministic-verification-calculator-signature).
Run: python3 demo-deterministic-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# deterministic-verification-calculator-signature record 1: What A Deterministic Verification Calculator Is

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
        raise ValueError("a value is not finite")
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
def calc_compute(inp):
    checks_run = inp.get("checks_run")
    checks_passed = inp.get("checks_passed")
    rounds = inp.get("rounds")
    seconds_per_check = inp.get("seconds_per_check")
    if not _is_whole(checks_run) or checks_run < 0 or checks_run > 1000000:
        return {"error": 'The checks run must be a whole number zero or larger.'}
    if not _is_whole(checks_passed) or checks_passed < 0 or checks_passed > 1000000:
        return {"error": 'The checks passed must be a whole number zero or larger.'}
    if not _is_whole(rounds) or rounds < 1 or rounds > 1000:
        return {"error": 'The rounds must be a whole number of one or more.'}
    if not _is_num(seconds_per_check) or seconds_per_check < 1e-06 or seconds_per_check > 3600:
        return {"error": 'The seconds for each check must be a number larger than zero.'}
    if checks_passed > checks_run:
        return {"error": "The checks passed cannot be more than the checks run."}
    total_checks = checks_run * rounds
    passed_total = checks_passed * rounds
    pass_rate = (checks_passed / checks_run * 100.0) if checks_run > 0 else 0.0
    total_seconds = total_checks * seconds_per_check
    checks_per_second = 1.0 / seconds_per_check
    return {"checks_run": checks_run, "checks_passed": checks_passed, "rounds": rounds, "seconds_per_check": seconds_per_check, "total_checks": _r5(total_checks), "passed_total": _r5(passed_total), "pass_rate": _r5(pass_rate), "total_seconds": _r5(total_seconds), "checks_per_second": _r5(checks_per_second)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"checks run {_fmt(inp.get('checks_run'))}")
    _parts.append(f"checks passed {_fmt(inp.get('checks_passed'))}")
    _parts.append(f"rounds {_fmt(inp.get('rounds'))}")
    _parts.append(f"seconds for each check {_fmt(inp.get('seconds_per_check'))}")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the pass rate is "
            f"{_fmt(res['pass_rate'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The checks in all is {_fmt(res['total_checks'])} checks.",
            f"The passed in all is {_fmt(res['passed_total'])} checks.",
            f"The pass rate is {_fmt(res['pass_rate'])} percent.",
            f"The check time is {_fmt(res['total_seconds'])} seconds.",
            f"The checks in a second is {_fmt(res['checks_per_second'])} checks.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(res["total_checks"] * res["pass_rate"] / 100.0)
    return (f"Work it a second way: the passed checks from the pass rate is "
            f"{_fmt(_v)} checks, the same passed in all.")

def alt_agrees(inp, res):
    _v = _r5(res["total_checks"] * res["pass_rate"] / 100.0)
    return abs(_v - res['passed_total']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"checks in all {_fmt(res['total_checks'])} checks",
        f"passed in all {_fmt(res['passed_total'])} checks",
        f"pass rate {_fmt(res['pass_rate'])} percent",
        f"check time {_fmt(res['total_seconds'])} seconds",
        f"checks in a second {_fmt(res['checks_per_second'])} checks",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'checks_run': rng.choice([10, 100, 1000, 5000]),
            'checks_passed': rng.choice([8, 90, 996, 4000]),
            'rounds': rng.choice([1, 2, 4, 10]),
            'seconds_per_check': rng.choice([0.02, 0.05, 0.1, 0.5]),
        }
        inp["checks_passed"] = min(inp["checks_passed"], inp["checks_run"])
        res = calc_compute(inp)
        if res.get('pass_rate') is not None and res['pass_rate'] > 90:
            over += 1
    return f"100 seeded deterministic verification calculators: {over} with a pass rate over ninety percent and {100 - over} at or under it."

inputs = {'checks_run': 1000, 'checks_passed': 996, 'rounds': 4, 'seconds_per_check': 0.02}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

