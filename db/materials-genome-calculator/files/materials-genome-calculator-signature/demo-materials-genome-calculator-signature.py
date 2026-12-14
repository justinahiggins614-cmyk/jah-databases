"""Demo program for the Materials Genome Calculator Database (materials-genome-calculator-signature).
Run: python3 demo-materials-genome-calculator-signature.py
The calculator computes from the numbers given.
"""
# materials-genome-calculator-signature record 1: What A Materials Genome Calculator Is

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
    compounds = inp.get("compounds")
    if not _is_whole(compounds) or compounds < 100 or compounds > 1000000:
        return {"error": "The compounds must be a whole number from one hundred to one million."}
    properties = inp.get("properties")
    if not _is_whole(properties) or properties < 1 or properties > 100:
        return {"error": "The properties must be a whole number from one to one hundred."}
    accuracy = inp.get("accuracy")
    if not _is_num(accuracy) or accuracy < 0.1 or accuracy > 1:
        return {"error": "The accuracy must be a number from one tenth to one."}
    compute_hours = inp.get("compute_hours")
    if not _is_whole(compute_hours) or compute_hours < 1 or compute_hours > 100000:
        return {"error": "The compute hours must be a whole number from one to one hundred thousand."}
    total_records = _r5(compounds * properties)
    correct = _r5(total_records * accuracy)
    hours_per_record = _r5(compute_hours / total_records)
    records_per_hour = _r5(total_records / compute_hours)
    return {"compounds": int(compounds), "properties": int(properties), "accuracy": accuracy, "compute_hours": int(compute_hours), "total_records": total_records, "correct": correct, "hours_per_record": hours_per_record, "records_per_hour": records_per_hour}
def _inputs_phrase(inp):
    return f"a materials genome calculator with compounds {_fmt(inp.get('compounds'))} compounds, properties {_fmt(inp.get('properties'))} properties, accuracy {_fmt(inp.get('accuracy'))} accuracy and compute hours {_fmt(inp.get('compute_hours'))} hours"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total records is the compounds times the properties, which is {_fmt(res['total_records'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total records is the compounds times the properties, which is {_fmt(res['total_records'])}.", f"The correct records is the total records times the accuracy, which is {_fmt(res['correct'])}.", f"The hours per record is the compute hours over the total records, which is {_fmt(res['hours_per_record'])}."]
def alt_line(inp, res):
    return f"Check the correct records the other way: the total records times the accuracy, which is {_fmt(_r5(res['total_records'] * res['accuracy']))}."
def alt_agrees(inp, res):
    return abs(res['correct'] - (_r5(res['total_records'] * res['accuracy']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total records {_fmt(res['total_records'])}", f"correct records {_fmt(res['correct'])}", f"hours per record {_fmt(res['hours_per_record'])}", f"records per hour {_fmt(res['records_per_hour'])}"]
def seeded_hundred():
    rng = random.Random(1372)
    over = 0
    for _ in range(100):
        compounds = rng.randrange(100, 1000001)
        properties = rng.randrange(1, 101)
        accuracy = rng.randrange(10, 101) / 100
        compute_hours = rng.randrange(1, 100001)
        s = calc_compute({'compounds': compounds, 'properties': properties, 'accuracy': accuracy, 'compute_hours': compute_hours})
        if s['total_records'] > 25000:
            over += 1
    return f'100 seeded materials genome calculators: {over} with total records over twenty-five thousand and {100 - over} at or under it.'

inputs = {'compounds': 10000, 'properties': 4, 'accuracy': 0.5, 'compute_hours': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

