import io
import re

def parse_resume_document(file_bytes: bytes) -> dict:
    try:
        # For MVP, we treat bytes as text if possible, 
        # or use a library like PyMuPDF (fitz) in your environment
        text = file_bytes.decode('utf-8', errors='ignore').lower()
        
        # Simple regex keyword matching for context
        skills_list = ["python", "javascript", "react", "fastapi", "sql", "java", "c++", "aws"]
        found_skills = [skill for skill in skills_list if re.search(rf"\b{skill}\b", text)]
        
        education_levels = ["bachelor", "master", "diploma", "b.e", "b.tech", "bsc"]
        found_edu = [edu for edu in education_levels if re.search(rf"\b{edu}\b", text)]

        return {
            "skills": found_skills,
            "education": found_edu[0] if found_edu else "Not specified",
            "experience_type": "Fresher" if "fresher" in text or len(text) < 2000 else "Experienced",
            "tools": ["git", "docker", "vs code"] # Static common tools for context
        }
    except Exception:
        # Per your rule: If parsing fails, return empty context so the system doesn't block
        return {"skills": [], "education": "Unknown", "experience_type": "Fresher", "tools": []}