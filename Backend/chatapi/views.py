import os
import json
import logging
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from dotenv import load_dotenv  # <--- 1. ADD THIS

# Modern 2026 SDK
from google import genai
from google.genai import types

# Load the .env file so os.getenv can see your key
load_dotenv() # <--- 2. ADD THIS

# Setup Logging
logger = logging.getLogger(__name__)

# 3. Configure the Client
# This will now correctly grab the key from your .env file
GEMINI_KEY = os.getenv("AIzaSyDTiSufqhPNA7TNgt9vYl90D6H8O1FabLU")

if not GEMINI_KEY:
    print("⚠️ WARNING: GEMINI_API_KEY not found in .env file!")

client = genai.Client(api_key=GEMINI_KEY)

@csrf_exempt
def chat(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST allowed"}, status=405)

    try:
        if not request.body:
            return JsonResponse({"error": "No data received"}, status=400)

        try:
            data = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON format"}, status=400)

        user_message = data.get('message', '').strip()

        if not user_message:
            return JsonResponse({"error": "Message cannot be empty"}, status=400)

        # Call Gemini API
        response = client.models.generate_content(
            model="gemini-2.0-flash", 
            contents=user_message
        )

        # Handle blocked or empty responses
        if not response.text:
            return JsonResponse({
                "reply": "I'm sorry, I cannot answer that due to safety guidelines."
            })

        return JsonResponse({"reply": response.text})

    except Exception as e:
        print(f"\n--- SERVER ERROR ---\n{str(e)}\n-------------------\n")
        return JsonResponse({"error": str(e)}, status=500)