"""Demo program for the Pizza Calculator Database (pizza-calculator-signature).
Run: python3 demo-pizza-calculator-signature.py
The calculator computes from the numbers given.
"""
# pizza-calculator-signature record 1: What A Pizza Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _pzca(i):
    guests, each, per = i["guests"], i["slices_each"], i["slices_per_pizza"]
    if per == 0:
        return None, "Slices per pizza must be greater than zero."
    total = guests * each
    pizzas = math.ceil(total / per)
    leftover = pizzas * per - total
    return {"total_slices": total, "pizzas": pizzas,
            "leftover_slices": leftover}, None
guests = 12
slices_each = 3
slices_per_pizza = 8
res, err = _pzca({'guests': guests, 'slices_each': slices_each, 'slices_per_pizza': slices_per_pizza})
total_slices = res['total_slices']
pizzas = res['pizzas']
leftover_slices = res['leftover_slices']
print(f"Worked example: guests {guests}, slices each {slices_each}, slices a pizza {slices_per_pizza} — total slices {fmt(total_slices)}, pizzas {fmt(pizzas)}, leftover slices {fmt(leftover_slices)}.")
print(f"Equation: pizzas = {guests} guests x {slices_each} slices each over {slices_per_pizza} slices a pizza, rounded up = {fmt(pizzas)}.")
