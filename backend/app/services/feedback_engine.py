def format_mentor_feedback(raw_ai_evaluation: dict):
    # Ensures the tone is mentorship-focused
    return {
        "well": f"🌟 {raw_ai_evaluation['feedback_well']}",
        "improvement": f"💡 {raw_ai_evaluation['feedback_improvement']}",
        "action": f"🎯 Next Step: {raw_ai_evaluation['feedback_action']}"
    }