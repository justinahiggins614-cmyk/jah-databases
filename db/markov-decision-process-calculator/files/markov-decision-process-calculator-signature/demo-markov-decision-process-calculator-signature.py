"""Demo program for the Markov Decision Process Calculator Database (markov-decision-process-calculator-signature).
Run: python3 demo-markov-decision-process-calculator-signature.py
The calculator computes from the numbers given.
"""
# markov-decision-process-calculator-signature record 1: What A Markov Decision Process Calculator Is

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
    states = inp.get('states')
    if not _is_whole(states) or states < 1 or states > 1000:
        return {"error": 'The states must be a whole number from one to one thousand.'}
    actions = inp.get('actions')
    if not _is_whole(actions) or actions < 1 or actions > 100:
        return {"error": 'The actions must be a whole number from one to one hundred.'}
    discount = inp.get('discount')
    if not _is_num(discount) or discount < 0.01 or discount > 0.99:
        return {"error": 'The discount must be a number from one hundredth to ninety-nine hundredths.'}
    reward = inp.get('reward')
    if not _is_num(reward) or reward < 0 or reward > 10000:
        return {"error": 'The reward must be a number from zero to ten thousand.'}
    pairs = states * actions
    value = _r5(reward / (1 - discount))
    bell = _r5(math.log(0.01) / math.log(discount))
    exp_ret = _r5(reward * discount / (1 - discount))
    return {"states": int(states), "actions": int(actions),
            "discount": discount, "reward": reward,
            "state_action_pairs": pairs, "value_bound": value,
            "bellman_iterations": bell, "expected_return": exp_ret}
def _inputs_phrase(inp):
    return f"a markov decision process of {_fmt(inp.get('states'))} states, {_fmt(inp.get('actions'))} actions, discount {_fmt(inp.get('discount'))}, and reward {_fmt(inp.get('reward'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The value bound is {_fmt(inp.get('reward'))} over one minus {_fmt(inp.get('discount'))}, which is {_fmt(res['value_bound'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The state action pairs are {_fmt(inp.get('states'))} times {_fmt(inp.get('actions'))}, which is {_fmt(res['state_action_pairs'])}." , f"The value bound is {_fmt(inp.get('reward'))} over one minus {_fmt(inp.get('discount'))}, which is {_fmt(res['value_bound'])}." , f"The expected return is {_fmt(inp.get('reward'))} times {_fmt(inp.get('discount'))} over one minus {_fmt(inp.get('discount'))}, which is {_fmt(res['expected_return'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the value bound minus the expected return is {_fmt(_r5(res['value_bound'] - res['expected_return']))}, which is the reward." 
def alt_agrees(inp, res):
    return abs((res["value_bound"] - res["expected_return"]) - res["reward"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"value bound {_fmt(res['value_bound'])}", f"state action pairs {_fmt(res['state_action_pairs'])}", f"bellman iterations {_fmt(res['bellman_iterations'])}", f"expected return {_fmt(res['expected_return'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        states = rng.randrange(1, 1001)
        actions = rng.randrange(1, 101)
        discount = rng.randrange(1, 100) / 100
        reward = rng.randrange(0, 1000001) / 100
        r = calc_compute(dict(states=states, actions=actions, discount=discount, reward=reward))
        if r.get('value_bound', 0) > 108.69565:
            over += 1
    return f'100 seeded markov Decision Process Calculators: {over} with a value bound over {_fmt(108.69565)} and {100 - over} at or under it.'

inputs = {'states': 10, 'actions': 4, 'discount': 0.08, 'reward': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

