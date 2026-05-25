from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class WorkoutBase(BaseModel):
    title: str
    description: str
    type: str
    duration: int
    calories_burned: float

class WorkoutCreate(WorkoutBase):
    pass

class Workout(WorkoutBase):
    id: int
    date: datetime
    user_id: int

    class Config:
        from_attributes = True

class ProgressBase(BaseModel):
    weight: float
    heart_rate: float
    calories_consumed: float

class ProgressCreate(ProgressBase):
    pass

class Progress(ProgressBase):
    id: int
    date: datetime
    user_id: int

    class Config:
        from_attributes = True

class UserBase(BaseModel):
    username: str
    weight: float
    height: float
    age: int
    goal: str
    fitness_level: str
    specialization: str

class UserCreate(UserBase):
    pass

class User(UserBase):
    id: int
    workouts: List[Workout] = []
    progress: List[Progress] = []

    class Config:
        from_attributes = True

class ChatRequest(BaseModel):
    message: str
    user_id: int
