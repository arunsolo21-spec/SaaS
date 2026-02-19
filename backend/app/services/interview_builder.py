def create_interview_context(profile_summary: dict):
    # Builds the background story for the AI
    context = (
        f"You are interviewing a candidate for a {profile_summary['role']} role. "
        f"They have a background in {profile_summary['major']}. "
        f"Their technical level is {profile_summary['level']}. "
        f"Conduct the interview in {profile_summary['language']} at a {profile_summary['difficulty']} difficulty."
    )
    
    if profile_summary['skills']:
        context += f" They mentioned skills in: {', '.join(profile_summary['skills'])}."
        
    return context