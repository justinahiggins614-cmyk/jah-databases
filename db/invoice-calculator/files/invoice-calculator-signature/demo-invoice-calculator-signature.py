"""Demo program for the Invoice Calculator Database (invoice-calculator-signature).
Run: python3 demo-invoice-calculator-signature.py
The calculator computes from the numbers given.
"""
# invoice-calculator-signature record 1: What An Invoice Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _invv(i):
    subtotal, tax, discount = i["subtotal"], i["tax"], i["discount"]
    discount_amount = subtotal * discount / 100.0
    taxable = subtotal - discount_amount
    tax_amount = taxable * tax / 100.0
    return {"discount_amount": discount_amount, "tax_amount": tax_amount,
            "total": taxable + tax_amount}, None
subtotal = 1000
tax = 8
discount = 10
res, err = _invv({'subtotal': subtotal, 'tax': tax, 'discount': discount})
discount_amount = res['discount_amount']
tax_amount = res['tax_amount']
total = res['total']
print(f"Worked example: subtotal {subtotal} dollars, tax {tax} percent, discount {discount} percent — discount {fmt(discount_amount)} dollars, tax {fmt(tax_amount)} dollars, total {fmt(total)} dollars.")
print(f"Equation: total = ({subtotal} minus discount) plus tax = {fmt(total)}.")
