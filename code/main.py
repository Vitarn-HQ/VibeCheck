from fastapi import FastAPI
import random

app = FastAPI(title="VibeCheck Crowd Mood API")

@app.get("/crowd-mood")
async def get_mood():
    return {
        "sentiment_score": round(random.uniform(0.6, 0.95), 2),
        "dominant_emotion": random.choice(["Excitement", "Focus", "Calm", "Anticipation"]),
        "crowd_density": f"{random.randint(400, 1200)} people",
        "engagement_rate": f"{random.randint(70, 95)}%",
        "safety_status": "Normal"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8012)
