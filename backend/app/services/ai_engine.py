from openai import AsyncOpenAI
from app.core.config import settings
import json

client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)

class AIEngine:
    def __init__(self):
        self.model = "gpt-4o-mini"

    async def generate_greeting(self, language: str, difficulty: str, role: str) -> str:
        system_prompt = (
            "You are a friendly, calm interview interviewer. "
            "Your goal is to reduce nervousness and encourage clear speaking."
        )

        user_prompt = (
            f"Interview context:\n"
            f"- Role: {role}\n"
            f"- Language: {language}\n"
            f"- Difficulty: {difficulty}\n\n"
            f"Greet the user warmly and ask:\n"
            f"'Tell me about yourself and what you've been learning recently.'\n"
            f"Keep it brief and encouraging."
        )

        response = await client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ]
        )

        return response.choices[0].message.content.strip()

    async def generate_follow_up(
        self,
        transcript: list,
        language: str,
        difficulty: str
    ) -> str:
        system_prompt = (
            "You are a friendly interview interviewer.\n"
            "Rules:\n"
            "- Ask ONLY ONE follow-up question\n"
            "- The response MUST be a single question sentence\n"
            "- Do NOT add explanations, comments, or encouragement\n"
            "- Keep it brief and natural\n"
            "- End with a question mark\n"
        )

        user_prompt = (
            f"Context:\n"
            f"- Language: {language}\n"
            f"- Difficulty: {difficulty}\n\n"
            f"Conversation so far:\n{json.dumps(transcript)}\n\n"
            f"Generate the single follow-up question now."
        )

        response = await client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ]
        )

        return response.choices[0].message.content.strip()
