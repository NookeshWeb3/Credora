
import random

def calculate_score(github_username):
    """
    Simulated AI Scoring Logic.
    In a real app, this would call LLM APIs to analyze code quality.
    """
    print(f"Analyzing {github_username}...")
    # Mock score between 50 and 100
    base_score = random.randint(50, 90)
    
    # Bonus for "cool" names (Mock logic)
    if "ai" in github_username.lower():
        base_score += 5
        
    return min(base_score, 100)
