from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    weight = Column(Float)
    height = Column(Float)
    age = Column(Integer)
    goal = Column(String)  # mass, strength, weight_loss, endurance
    fitness_level = Column(String) # beginner, intermediate, advanced
    specialization = Column(String) # bodybuilding, calisthenics, boxing, mma
    
    workouts = relationship("Workout", back_populates="owner")
    progress = relationship("Progress", back_populates="owner")

class Workout(Base):
    __tablename__ = "workouts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(Text)
    type = Column(String) # MMA, Boxe, etc.
    duration = Column(Integer) # minutes
    calories_burned = Column(Float)
    date = Column(DateTime, default=datetime.datetime.utcnow)
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="workouts")

class Progress(Base):
    __tablename__ = "progress"

    id = Column(Integer, primary_key=True, index=True)
    weight = Column(Float)
    heart_rate = Column(Float)
    calories_consumed = Column(Float)
    date = Column(DateTime, default=datetime.datetime.utcnow)
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="progress")
