"""Personal Financial Future Simulator — full scenario table (priority extra file).
Projects a starting total forward at five percent, with monthly payments.
Run: python3 financial-scenarios.py
"""
START = 4350.0
MONTHLY = 100.0
RATE = 0.05

def future_value(start, monthly, rate, years):
    balance = start
    months = years * 12
    monthly_rate = rate / 12
    for _ in range(months):
        balance = balance * (1 + monthly_rate) + monthly
    return balance

if __name__ == "__main__":
    print("Starting total: " + format(START, ".2f") + " dollars; monthly payment: 100.00 dollars; yearly rate: five percent.")
    for years in (5, 10, 20, 30):
        print("Year " + str(years) + ": " + format(future_value(START, MONTHLY, RATE, years), ".2f") + " dollars.")
