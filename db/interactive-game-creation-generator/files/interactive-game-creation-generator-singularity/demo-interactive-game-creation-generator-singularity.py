"""Demo program for the Interactive Game Creation Database (interactive-game-creation-generator-singularity).
Run: python3 demo-interactive-game-creation-generator-singularity.py
"""
secret = 7
guesses = [3, 9, 7]
tries = 0
for guess in guesses:
    tries += 1
    if guess < secret:
        print(f"Try {tries}: {guess} is too low")
    elif guess > secret:
        print(f"Try {tries}: {guess} is too high")
    else:
        print(f"Try {tries}: {guess} is right - you win")
print(f"You win in {tries} tries with the secret {secret}")
