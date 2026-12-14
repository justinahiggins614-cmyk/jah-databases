"""Demo program for the Artificial General Intelligence Evaluation Framework Database (artificial-general-intelligence-evaluation-framework-signature).
Run: python3 demo-artificial-general-intelligence-evaluation-framework-signature.py
The calculator computes from the numbers given.
"""
# artificial-general-intelligence-evaluation-framework-signature record 1: What An Artificial General Intelligence Evaluation Framework Is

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
    tasks = inp.get("tasks")
    benchmarks = inp.get("benchmarks")
    agents = inp.get("agents")
    passed = inp.get("passed")
    if not _is_whole(tasks) or tasks < 2 or tasks > 10000:
        return {"error": "The task count must be a whole number from two to ten thousand."}
    if not _is_whole(benchmarks) or benchmarks < 2 or benchmarks > 1000:
        return {"error": "The benchmark count must be a whole number from two to one thousand."}
    if not _is_whole(agents) or agents < 2 or agents > 1000:
        return {"error": "The agent count must be a whole number from two to one thousand."}
    if not _is_whole(passed) or passed < 0 or passed > 10000:
        return {"error": "The passed count must be a whole number from zero to ten thousand."}
    tasks_per_benchmark = _r5(inp.get("tasks") / inp.get("benchmarks") if inp.get("benchmarks") > 0 else 0)
    agents_per_benchmark = _r5(inp.get("agents") / inp.get("benchmarks") if inp.get("benchmarks") > 0 else 0)
    pass_rate = _r5(inp.get("passed") / inp.get("tasks") * 100 if inp.get("tasks") > 0 else 0)
    total_cases = _r5(inp.get("tasks") + inp.get("agents"))
    return {"tasks": tasks, "benchmarks": benchmarks, "agents": agents, "passed": passed, "tasks_per_benchmark": tasks_per_benchmark, "agents_per_benchmark": agents_per_benchmark, "pass_rate": pass_rate, "total_cases": total_cases}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('tasks'))}, {_fmt(inp.get('benchmarks'))}, {_fmt(inp.get('agents'))}, and {_fmt(inp.get('passed'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tasks per benchmark is {_fmt(res['tasks_per_benchmark'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tasks per benchmark are the tasks over the benchmarks, which is {_fmt(res['tasks_per_benchmark'])}." , f"The agents per benchmark are the agents over the benchmarks, which is {_fmt(res['agents_per_benchmark'])}." , f"The pass rate is the passed over the tasks, times one hundred, which is {_fmt(res['pass_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the tasks per benchmark times the benchmarks gives {_fmt(_r5(res['tasks_per_benchmark'] * (inp.get('benchmarks'))))} which is the task count." 
def alt_agrees(inp, res):
    return abs(_r5(res['tasks_per_benchmark'] * (inp.get('benchmarks'))) - (inp.get('tasks'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tasks per benchmark {_fmt(res['tasks_per_benchmark'])}", f"agents per benchmark {_fmt(res['agents_per_benchmark'])}", f"pass rate {_fmt(res['pass_rate'])}", f"total cases {_fmt(res['total_cases'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'tasks': rng.randrange(2, 10001), 'benchmarks': rng.randrange(2, 1001), 'agents': rng.randrange(2, 1001), 'passed': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["tasks_per_benchmark"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a tasks per benchmark above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'tasks': 100, 'benchmarks': 20, 'agents': 10, 'passed': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

