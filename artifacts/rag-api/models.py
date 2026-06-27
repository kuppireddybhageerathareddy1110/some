from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class HealthStatus(BaseModel):
    status: str


class SessionInput(BaseModel):
    title: Optional[str] = None


class Source(BaseModel):
    documentId: str
    documentName: str
    excerpt: str
    pageNumber: Optional[int] = None


class Session(BaseModel):
    id: str
    title: str
    createdAt: datetime
    updatedAt: datetime
    messageCount: int


class Message(BaseModel):
    id: str
    sessionId: str
    role: str
    content: str
    sources: Optional[List[Source]] = None
    createdAt: datetime


class MessageInput(BaseModel):
    content: str


class Document(BaseModel):
    id: str
    filename: str
    fileType: str
    status: str
    chunkCount: Optional[int] = None
    uploadedAt: datetime


class Stats(BaseModel):
    totalDocuments: int
    totalSessions: int
    totalMessages: int
    documentsReady: int
