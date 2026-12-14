"""Demo program for the Depreciation Calculator Database (depreciation-calculator-signature).
Run: python3 demo-depreciation-calculator-signature.py
The calculator computes from the numbers given.
"""
# depreciation-calculator-signature record 1: What A Depreciation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _dprc(i):
    cost, salvage, life = i["cost"], i["salvage"], i["life"]
    if life <= 0:
        return None, "Life must be greater than zero."
    if salvage > cost:
        return None, "Salvage value must not exceed the cost."
    annual = (cost - salvage) / life
    return {"annual_depreciation": annual, "book_value_year1": cost - annual, "total_depreciable": cost - salvage}, None
cost = 10000
salvage = 1000
life = 5
res, err = _dprc({'cost': cost, 'salvage': salvage, 'life': life})
annual_depreciation = res['annual_depreciation']
book_value_year1 = res['book_value_year1']
total_depreciable = res['total_depreciable']
print(f"Worked example: cost {cost} dollars, salvage value {salvage} dollars, life {life} years — annual depreciation {fmt(annual_depreciation)} dollars a year, book value after one year {fmt(book_value_year1)} dollars, total depreciable amount {fmt(total_depreciable)} dollars.")
print(f"Equation: annual depreciation = ({cost} minus {salvage}) over {life} = {fmt(annual_depreciation)}.")
