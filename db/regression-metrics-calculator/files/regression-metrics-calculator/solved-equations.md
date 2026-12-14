# Solved equations — Regression Metrics

Formula: MAE = mean |a-p|; MSE = mean (a-p)^2; RMSE = sqrt(MSE)

## Case 1

Input: {'actual': [1, 2, 3], 'predicted': [1, 2, 3]}

Worked: MAE = mean |a-p|; MSE = mean (a-p)^2; RMSE = sqrt(MSE)

Result: {'mae': 0.0, 'mse': 0.0, 'rmse': 0.0}

## Case 2

Input: {'actual': [10, 20, 30], 'predicted': [12, 18, 33]}

Worked: MAE = mean |a-p|; MSE = mean (a-p)^2; RMSE = sqrt(MSE)

Result: {'mae': 2.3333333333333335, 'mse': 5.666666666666667, 'rmse': 2.3804761428476167}

## Case 3

Input: {'actual': [5, 5, 5], 'predicted': [4, 6, 5]}

Worked: MAE = mean |a-p|; MSE = mean (a-p)^2; RMSE = sqrt(MSE)

Result: {'mae': 0.6666666666666666, 'mse': 0.6666666666666666, 'rmse': 0.816496580927726}

