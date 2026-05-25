import subprocess
import os
import sys
import time

def run():
    print("🚀 Starting AI Fitness Coach Masterpiece...")
    
    # Start Backend
    print("📦 Starting Backend (FastAPI)...")
    backend = subprocess.Popen([sys.executable, "-m", "uvicorn", "main:app", "--reload", "--port", "8000"], cwd="backend")
    
    # Start Frontend
    print("🎨 Starting Frontend (Vite)...")
    frontend = subprocess.Popen(["npm", "run", "dev"], cwd="frontend", shell=True)
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n👋 Shutting down...")
        backend.terminate()
        frontend.terminate()

if __name__ == "__main__":
    run()
