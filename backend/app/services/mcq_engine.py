import random

# Example structure for MVP
# In production, this would be a larger dictionary or a DB table
QUESTION_BANK = {
    "Software Engineer": {
        "Computer Science": [
            {
                "id": 1, 
                "question": "Which data structure uses LIFO (Last In First Out)?", 
                "options": ["Queue", "Stack", "Array", "Linked List"], 
                "correct": "Stack"
            },
            {
                "id": 2, 
                "question": "What is the time complexity of searching in a Hash Map (Average Case)?", 
                "options": ["O(n)", "O(log n)", "O(1)", "O(n^2)"], 
                "correct": "O(1)"
            }
        ]
    }
}

def get_diagnostic_questions(role: str, major: str):
    questions = QUESTION_BANK.get(role, {}).get(major, [])
    # Return questions without the "correct" answer key for the frontend
    return [
        {"id": q["id"], "question": q["question"], "options": q["options"]} 
        for q in questions
    ]

def evaluate_diagnostic(user_answers: list, role: str, major: str):
    correct_count = 0
    questions = QUESTION_BANK.get(role, {}).get(major, [])
    
    # Map for easy lookup
    q_map = {q["id"]: q["correct"] for q in questions}
    
    for ans in user_answers:
        if q_map.get(ans["id"]) == ans["selected_option"]:
            correct_count += 1
            
    total = len(questions)
    score_pct = (correct_count / total * 100) if total > 0 else 0
    
    if score_pct <= 40:
        level, diff, lang = "Beginner", "Easy", "Tamil"
    elif score_pct <= 75:
        level, diff, lang = "Medium", "Medium", "Tanglish"
    else:
        level, diff, lang = "Strong", "Hard", "English"
        
    return {
        "knowledge_level": level,
        "score_percentage": score_pct,
        "recommended_difficulty": diff,
        "recommended_language": lang,
        "strengths": [], # Logic to add topics can go here
        "weak_areas": []
    }