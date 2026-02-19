def build_skill_profile(user_profile, resume_data, diagnostic_data):
    # This service merges 'Intent' (Profile) + 'Context' (Resume) + 'Truth' (Diagnostic)
    return {
        "role": user_profile.job_role,
        "major": user_profile.major,
        "experience": resume_data.parsed_context.get("experience_type", "Fresher") if resume_data else "Fresher",
        "skills": resume_data.parsed_context.get("skills", []) if resume_data else [],
        "level": diagnostic_data.knowledge_level,
        "difficulty": diagnostic_data.recommended_difficulty,
        "language": diagnostic_data.recommended_language
    }