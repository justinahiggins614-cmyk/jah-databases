"""Demo program for the Cocktail Calculator Database (cocktail-calculator-signature).
Run: python3 demo-cocktail-calculator-signature.py
The calculator computes from the numbers given.
"""
# cocktail-calculator-signature record 1: What A Cocktail Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _cktl(i):
    guests, drinks, ml, abv = i["guests"], i["drinks"], i["ml"], i["abv"]
    total_drinks = guests * drinks
    total_ml = total_drinks * ml
    bottles = math.ceil(total_ml / 750.0)
    alcohol_ml = total_ml * abv / 100.0
    return {"total_drinks": total_drinks, "total_ml": total_ml,
            "bottles": bottles, "alcohol_ml": alcohol_ml}, None
guests = 10
drinks = 3
ml = 150
abv = 40
res, err = _cktl({'guests': guests, 'drinks': drinks, 'ml': ml, 'abv': abv})
total_drinks = res['total_drinks']
total_ml = res['total_ml']
bottles = res['bottles']
alcohol_ml = res['alcohol_ml']
print(f"Worked example: guests {guests}, drinks each {drinks}, millilitres a drink {ml}, alcohol {abv} percent — total drinks {fmt(total_drinks)}, total millilitres {fmt(total_ml)}, bottles {fmt(bottles)}, alcohol millilitres {fmt(alcohol_ml)}.")
print(f"Equation: total millilitres = {guests} guests x {drinks} drinks each x {ml} millilitres a drink = {fmt(total_ml)}.")
