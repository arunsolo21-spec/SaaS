import httpx
from app.core.config import settings
import logging

logger = logging.getLogger(__name__)

class VoiceEngine:
    def __init__(self):
        self.deepgram_url = "https://api.deepgram.com/v1/listen"
        self.sarvam_url = "https://api.sarvam.ai/text-to-speech"
        self.elevenlabs_url = (
            f"https://api.elevenlabs.io/v1/text-to-speech/"
            f"{settings.ELEVENLABS_VOICE_ID}"
        )

    async def speech_to_text(
        self,
        audio_content: bytes,
        content_type: str = "audio/webm"
    ) -> str:
        headers = {
            "Authorization": f"Token {settings.DEEPGRAM_API_KEY}",
            "Content-Type": content_type
        }

        params = {
            "model": "nova-2",
            "smart_format": True,
            "language": "en-IN"
        }

        try:
            async with httpx.AsyncClient(timeout=15) as client:
                response = await client.post(
                    self.deepgram_url,
                    headers=headers,
                    params=params,
                    content=audio_content
                )
                response.raise_for_status()

                data = response.json()
                transcript = (
                    data.get("results", {})
                        .get("channels", [{}])[0]
                        .get("alternatives", [{}])[0]
                        .get("transcript", "")
                )

                return transcript.strip()

        except Exception as e:
            logger.warning(f"STT failed: {e}")
            return ""

    async def text_to_speech(self, text: str, language: str) -> str:
        if language.lower() in ["tamil", "tanglish"]:
            return await self._sarvam_tts(text)
        return await self._elevenlabs_tts(text)

    async def _sarvam_tts(self, text: str) -> str:
        headers = {"api-subscription-key": settings.SARVAM_API_KEY}
        payload = {
            "inputs": [text],
            "target_language_code": "ta-IN",
            "speaker": "meera",
            "pitch": 0,
            "pace": 1.0
        }

        try:
            async with httpx.AsyncClient(timeout=15) as client:
                response = await client.post(
                    self.sarvam_url,
                    json=payload,
                    headers=headers
                )
                response.raise_for_status()

                # TODO: Save audio to storage and return real URL
                return "sarvam_audio_url_placeholder"

        except Exception as e:
            logger.warning(f"Sarvam TTS failed: {e}")
            return ""

    async def _elevenlabs_tts(self, text: str) -> str:
        headers = {
            "xi-api-key": settings.ELEVENLABS_API_KEY,
            "Content-Type": "application/json"
        }

        payload = {
            "text": text,
            "model_id": "eleven_monolingual_v1",
            "voice_settings": {
                "stability": 0.5,
                "similarity_boost": 0.5
            }
        }

        try:
            async with httpx.AsyncClient(timeout=15) as client:
                response = await client.post(
                    self.elevenlabs_url,
                    json=payload,
                    headers=headers
                )
                response.raise_for_status()

                # TODO: Save audio to storage and return real URL
                return "elevenlabs_audio_url_placeholder"

        except Exception as e:
            logger.warning(f"ElevenLabs TTS failed: {e}")
            return ""
