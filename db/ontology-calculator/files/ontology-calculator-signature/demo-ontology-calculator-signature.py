"""Demo program for the Ontology Calculator Database (ontology-calculator-signature).
Run: python3 demo-ontology-calculator-signature.py
The calculator computes from the numbers given.
"""
# ontology-calculator-signature record 1: What An Ontology Calculator Is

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
    classes = inp.get("classes")
    properties = inp.get("properties")
    instances = inp.get("instances")
    relations_per_instance = inp.get("relations_per_instance")
    if not _is_whole(classes) or classes < 0 or classes > 100000:
        return {"error": 'The classes must be a whole number zero or larger.'}
    if not _is_whole(properties) or properties < 0 or properties > 100000:
        return {"error": 'The properties must be a whole number zero or larger.'}
    if not _is_whole(instances) or instances < 0 or instances > 10000000:
        return {"error": 'The instances must be a whole number zero or larger.'}
    if not _is_whole(relations_per_instance) or relations_per_instance < 0 or relations_per_instance > 1000:
        return {"error": 'The links for each instance must be a whole number zero or larger.'}
    total_terms = classes + properties
    total_assertions = instances * relations_per_instance
    instances_per_class = (instances / classes) if classes > 0 else 0.0
    properties_per_class = (properties / classes) if classes > 0 else 0.0
    total_statements = total_terms + total_assertions
    return {"classes": classes, "properties": properties, "instances": instances, "relations_per_instance": relations_per_instance, "total_terms": _r5(total_terms), "total_assertions": _r5(total_assertions), "instances_per_class": _r5(instances_per_class), "properties_per_class": _r5(properties_per_class), "total_statements": _r5(total_statements)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"classes {_fmt(inp.get('classes'))}")
    _parts.append(f"properties {_fmt(inp.get('properties'))}")
    _parts.append(f"instances {_fmt(inp.get('instances'))}")
    _parts.append(f"links for each instance {_fmt(inp.get('relations_per_instance'))}")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the statements in all is "
            f"{_fmt(res['total_statements'])} statements.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The terms in all is {_fmt(res['total_terms'])} terms.",
            f"The assertions is {_fmt(res['total_assertions'])} assertions.",
            f"The instances for each class is {_fmt(res['instances_per_class'])} instances.",
            f"The properties for each class is {_fmt(res['properties_per_class'])} properties.",
            f"The statements in all is {_fmt(res['total_statements'])} statements.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(res["total_terms"] + res["total_assertions"])
    return (f"Work it a second way: the statements from the terms and the assertions is "
            f"{_fmt(_v)} statements, the same statements in all.")

def alt_agrees(inp, res):
    _v = _r5(res["total_terms"] + res["total_assertions"])
    return abs(_v - res['total_statements']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"terms in all {_fmt(res['total_terms'])} terms",
        f"assertions {_fmt(res['total_assertions'])} assertions",
        f"instances for each class {_fmt(res['instances_per_class'])} instances",
        f"properties for each class {_fmt(res['properties_per_class'])} properties",
        f"statements in all {_fmt(res['total_statements'])} statements",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'classes': rng.choice([0, 10, 50, 100]),
            'properties': rng.choice([0, 5, 20, 50]),
            'instances': rng.choice([0, 100, 1000, 5000]),
            'relations_per_instance': rng.choice([0, 1, 5, 10]),
        }
        res = calc_compute(inp)
        if res.get('total_statements') is not None and res['total_statements'] > 1000:
            over += 1
    return f"100 seeded ontology calculators: {over} with over one thousand statements and {100 - over} at or under it."

inputs = {'classes': 50, 'properties': 20, 'instances': 1000, 'relations_per_instance': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

