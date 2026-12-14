"""Demo program for the Salary Calculator + Income Tax Calculator Mix Database (salary-income-tax-calculator-signature).
Run: python3 demo-salary-income-tax-calculator-signature.py
The calculator computes from the numbers given.
"""
# salary-income-tax-calculator-signature record 1: What A Salary Calculator + Income Tax Calculator Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
annual_salary = 60000
tax_rate = 0.22
deductions = 5000
pay_periods = 12
taxable_income = max(0, annual_salary - deductions)
tax_owed = taxable_income * tax_rate
net_annual = annual_salary - tax_owed
net_per_pay = net_annual / pay_periods
print(f"Worked example: annual salary {annual_salary}, tax rate {tax_rate}, deductions {deductions} and pay periods {pay_periods} — taxable income {fmt(taxable_income)}, tax owed {fmt(tax_owed)}, net annual pay {fmt(net_annual)}, net pay per period {fmt(net_per_pay)}.")
print(f"Equation: tax owed = max(0, {annual_salary} - {deductions}) x {tax_rate} = {fmt(tax_owed)}.")
