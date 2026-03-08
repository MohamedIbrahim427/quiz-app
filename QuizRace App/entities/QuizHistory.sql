{
  "name": "QuizHistory",
  "type": "object",
  "properties": {
    "quiz_id": {
      "type": "string"
    },
    "session_id": {
      "type": "string"
    },
    "quiz_title": {
      "type": "string"
    },
    "score": {
      "type": "number"
    },
    "rank": {
      "type": "number"
    },
    "total_players": {
      "type": "number"
    },
    "points_earned": {
      "type": "number"
    },
    "user_email": {
      "type": "string"
    }
  },
  "required": [
    "quiz_title"
  ]
}