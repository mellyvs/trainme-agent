import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def get_fitness_advice(user_data, history, message):
    if not GEMINI_API_KEY:
        return "Gemini API Key not configured. Please add GEMINI_API_KEY to your .env file."

    model = genai.GenerativeModel('gemini-2.5-flash')
    
    system_prompt = f"""
    You are an AI Fitness Coach. Your goal is to assist the user in their fitness journey.
    User Profile:
    - Name: {user_data.username}
    - Goal: {user_data.goal}
    - Fitness Level: {user_data.fitness_level}
    - Specialization: {user_data.specialization} (Bodybuilding, Calisthenics, Boxing, MMA)
    - Weight: {user_data.weight}kg, Height: {user_data.height}cm, Age: {user_data.age}
    
    Context:
    The user is interested in personal evolution in {user_data.specialization}. 
    Provide technical, motivating, and personalized advice. 
    Focus on data-driven suggestions based on their progress.
    Keep the tone professional yet encouraging, like a high-level sports coach.
    You can suggest workout modifications, highlight weaknesses, and help with planning.
    """
    
    chat = model.start_chat(history=history)
    response = chat.send_message(f"{system_prompt}\n\nUser: {message}")
    
    return response.text
