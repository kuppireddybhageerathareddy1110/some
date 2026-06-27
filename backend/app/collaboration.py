from fastapi import WebSocket
from starlette.websockets import WebSocketState
from typing import Dict
import json


class ConnectionManager:

    def __init__(self):

        self.rooms: Dict[str, Dict[str, WebSocket]] = {}

    async def connect(self, websocket: WebSocket, room_id: str, user_id: str):

        await websocket.accept()

        if room_id not in self.rooms:
            self.rooms[room_id] = {}

        self.rooms[room_id][user_id] = websocket

    def disconnect(self, room_id, user_id):

        if room_id in self.rooms:
            self.rooms[room_id].pop(user_id, None)
            if not self.rooms[room_id]:
                self.rooms.pop(room_id, None)

    async def broadcast(self, room_id, sender_id, message):

        stale_users = []

        for user, ws in list(self.rooms.get(room_id, {}).items()):

            if user != sender_id:

                try:
                    if ws.client_state == WebSocketState.CONNECTED:
                        await ws.send_text(json.dumps(message))
                    else:
                        stale_users.append(user)
                except RuntimeError:
                    stale_users.append(user)

        for user in stale_users:
            self.disconnect(room_id, user)
