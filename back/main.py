from fastapi import FastAPI, HTTPException
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, List
from motor.motor_asyncio import AsyncIOMotorClient
import time
import os

load_dotenv()

app = FastAPI(title="Sticky Notes API")

# CORS settings, to make Angular send reqs ( localhost:4200)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB setup
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
client = AsyncIOMotorClient(MONGO_URL)
db = client.sticky_notes_db
notes_collection = db.get_collection("notes")


# Pydantic Models (strict typing)
class NoteModel(BaseModel):

    id: int = Field(default_factory=lambda: int(time.time() * 1000))
    createdAt: int = Field(default_factory=lambda: int(time.time() * 1000))

    text: str = Field(..., max_length=500, description="Note text")
    color: str = Field(..., min_length=3)
    rotation: str
    col: int = Field(..., ge=1, le=4)
    row: int = Field(..., ge=1, le=3)


# this model - Partial<Note>  analog from Angular.
class NoteUpdateModel(BaseModel):
    text: Optional[str] = None
    color: Optional[str] = None
    rotation: Optional[str] = None
    col: Optional[int] = None
    row: Optional[int] = None


# API endpoints


@app.get("/notes", response_model=List[NoteModel])
async def get_notes():
    """get all notes from board"""
    # instead _id from MongoDB, give our structure
    notes = await notes_collection.find({}, {"_id": 0}).to_list(1000)
    return notes


@app.post("/notes", response_model=NoteModel)
async def create_note(note: NoteModel):
    """create new note"""
    note_dict = note.model_dump()
    await notes_collection.insert_one(note_dict.copy())
    return note_dict


@app.put("/notes/{note_id}", response_model=NoteModel)
async def update_note(note_id: int, note_update: NoteUpdateModel):
    """update data for note"""

    update_data = note_update.model_dump(exclude_unset=True)

    if update_data:
        result = await notes_collection.update_one(
            {"id": note_id}, {"$set": update_data}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Note is not found")

    updated_note = await notes_collection.find_one({"id": note_id}, {"_id": 0})
    return updated_note


@app.delete("/notes/{note_id}")
async def delete_note(note_id: int):
    """delete note"""
    result = await notes_collection.delete_one({"id": note_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Note is not found")
    return {"status": "success"}
