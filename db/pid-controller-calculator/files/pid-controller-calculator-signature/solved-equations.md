# Solved equations — PID Controller

Formula: output = Kp x e + Ki x integral(e) + Kd x derivative(e)

## Case 1

Input: {'kp': 1, 'ki': 0.1, 'kd': 0.5, 'error': 2, 'integral': 5, 'derivative': 0.2}

Worked: output = Kp x e + Ki x integral(e) + Kd x derivative(e)

Result: {'output': 2.6}

## Case 2

Input: {'kp': 2, 'ki': 0.5, 'kd': 1, 'error': 1, 'integral': 2, 'derivative': 0.5}

Worked: output = Kp x e + Ki x integral(e) + Kd x derivative(e)

Result: {'output': 3.5}

## Case 3

Input: {'kp': 0.5, 'ki': 0.05, 'kd': 0.2, 'error': 4, 'integral': 10, 'derivative': 0.1}

Worked: output = Kp x e + Ki x integral(e) + Kd x derivative(e)

Result: {'output': 2.52}

