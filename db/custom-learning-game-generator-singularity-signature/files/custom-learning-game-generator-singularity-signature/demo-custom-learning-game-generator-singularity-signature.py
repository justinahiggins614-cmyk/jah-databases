"""Demo program for the Custom Learning Game Database (custom-learning-game-generator-singularity-signature).
Run: python3 demo-custom-learning-game-generator-singularity-signature.py
"""
rounds = 3
questions_a_round = 4
points_a_question = 2
total_questions = rounds * questions_a_round
total_points = total_questions * points_a_question
print(f"{rounds} rounds, {total_questions} questions in total, {total_points} points to win; {questions_a_round} questions a round")
