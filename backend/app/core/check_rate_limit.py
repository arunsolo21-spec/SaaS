from fastapi import HTTPException, status
import time

user_request_counts = {}

def check_rate_limit(user_id: int, limit: int = 5):
    current_time = time.time()
    window = 60 * 60 * 24

    data = user_request_counts.get(user_id)

    if not data or current_time - data["start_time"] >= window:
        user_request_counts[user_id] = {
            "count": 1,
            "start_time": current_time
        }
        return

    data["count"] += 1

    if data["count"] > limit:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Daily interview limit reached. Take a break and come back tomorrow."
        )
