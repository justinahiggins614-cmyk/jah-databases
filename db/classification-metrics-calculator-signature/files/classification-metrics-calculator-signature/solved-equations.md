# Solved equations — Classification Metrics

Formula: precision = TP/(TP+FP); recall = TP/(TP+FN); F1 = 2PR/(P+R)

## Case 1

Input: {'tp': 80, 'fp': 20, 'fn': 10}

Worked: precision = TP/(TP+FP); recall = TP/(TP+FN); F1 = 2PR/(P+R)

Result: {'precision': 0.8, 'recall': 0.8888888888888888, 'f1': 0.8421052631578948}

## Case 2

Input: {'tp': 45, 'fp': 5, 'fn': 5}

Worked: precision = TP/(TP+FP); recall = TP/(TP+FN); F1 = 2PR/(P+R)

Result: {'precision': 0.9, 'recall': 0.9, 'f1': 0.9}

## Case 3

Input: {'tp': 100, 'fp': 0, 'fn': 25}

Worked: precision = TP/(TP+FP); recall = TP/(TP+FN); F1 = 2PR/(P+R)

Result: {'precision': 1.0, 'recall': 0.8, 'f1': 0.888888888888889}

