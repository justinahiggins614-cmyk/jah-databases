"""Demo program for the Knowledge Graph Calculator Database (knowledge-graph-calculator-signature).
Run: python3 demo-knowledge-graph-calculator-signature.py
The calculator computes from the numbers given.
"""
# knowledge-graph-calculator-signature record 1: What A Knowledge Graph Calculator Is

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
    entities = inp.get("entities")
    relationships = inp.get("relationships")
    avg_properties_per_entity = inp.get("avg_properties_per_entity")
    bytes_per_triple = inp.get("bytes_per_triple")
    if not _is_whole(entities) or entities < 2 or entities > 1000000:
        return {"error": 'The entities must be a whole number of two or more.'}
    if not _is_whole(relationships) or relationships < 0 or relationships > 100000000:
        return {"error": 'The links must be a whole number zero or larger.'}
    if not _is_num(avg_properties_per_entity) or avg_properties_per_entity < 0 or avg_properties_per_entity > 1000:
        return {"error": 'The properties for each entity must be a number zero or larger.'}
    if not _is_num(bytes_per_triple) or bytes_per_triple < 0 or bytes_per_triple > 1000000:
        return {"error": 'The bytes for each triple must be a number zero or larger.'}
    total_triples = relationships
    total_properties = entities * avg_properties_per_entity
    graph_density = relationships / (entities * (entities - 1))
    avg_degree = relationships / entities
    storage_bytes = total_triples * bytes_per_triple
    storage_gb = storage_bytes / 1000000000.0
    return {"entities": entities, "relationships": relationships, "avg_properties_per_entity": avg_properties_per_entity, "bytes_per_triple": bytes_per_triple, "total_triples": _r5(total_triples), "total_properties": _r5(total_properties), "graph_density": _r5(graph_density), "avg_degree": _r5(avg_degree), "storage_bytes": _r5(storage_bytes), "storage_gb": _r5(storage_gb)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"entities {_fmt(inp.get('entities'))}")
    _parts.append(f"links {_fmt(inp.get('relationships'))}")
    _parts.append(f"properties for each entity {_fmt(inp.get('avg_properties_per_entity'))}")
    _parts.append(f"bytes for each triple {_fmt(inp.get('bytes_per_triple'))} bytes")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the graph density is "
            f"{_fmt(res['graph_density'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The triples is {_fmt(res['total_triples'])} triples.",
            f"The properties in all is {_fmt(res['total_properties'])} properties.",
            f"The graph density is {_fmt(res['graph_density'])}.",
            f"The average links per entity is {_fmt(res['avg_degree'])} links.",
            f"The storage size is {_fmt(res['storage_bytes'])} bytes.",
            f"The storage size is {_fmt(res['storage_gb'])} gigabytes.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(res["avg_degree"] * inp["entities"])
    return (f"Work it a second way: the links from the average links per entity is "
            f"{_fmt(_v)}, the same links.")

def alt_agrees(inp, res):
    _v = _r5(res["avg_degree"] * inp["entities"])
    return abs(_v - res['relationships']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"triples {_fmt(res['total_triples'])} triples",
        f"properties in all {_fmt(res['total_properties'])} properties",
        f"graph density {_fmt(res['graph_density'])}",
        f"average links per entity {_fmt(res['avg_degree'])} links",
        f"storage size {_fmt(res['storage_bytes'])} bytes",
        f"storage size {_fmt(res['storage_gb'])} gigabytes",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'entities': rng.choice([10, 100, 1000, 5000]),
            'relationships': rng.choice([0, 250, 5000, 20000]),
            'avg_properties_per_entity': rng.choice([0, 2, 4, 10]),
            'bytes_per_triple': rng.choice([50, 100, 200, 1000]),
        }
        res = calc_compute(inp)
        if res.get('graph_density') is not None and res['graph_density'] > 0.01:
            over += 1
    return f"100 seeded knowledge graph calculators: {over} with a graph density over one hundredth and {100 - over} at or under it."

inputs = {'entities': 1000, 'relationships': 5000, 'avg_properties_per_entity': 4, 'bytes_per_triple': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

