# Solved equations — Tolerance Stack-Up

Formula: RSS = sqrt(sum of squares); worst case = sum of tolerances

## Case 1

Input: {'tolerances': [0.1, 0.2, 0.1]}

Worked: RSS = sqrt(sum of squares); worst case = sum of tolerances

Result: {'rss_tolerance': 0.24494897427831783, 'worst_case_tolerance': 0.4}

## Case 2

Input: {'tolerances': [0.05, 0.05, 0.05, 0.05]}

Worked: RSS = sqrt(sum of squares); worst case = sum of tolerances

Result: {'rss_tolerance': 0.1, 'worst_case_tolerance': 0.2}

## Case 3

Input: {'tolerances': [0.5, 0.25]}

Worked: RSS = sqrt(sum of squares); worst case = sum of tolerances

Result: {'rss_tolerance': 0.5590169943749475, 'worst_case_tolerance': 0.75}

