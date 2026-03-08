{
  "name": "QuizSession",
  "type": "object",
  "properties": {
    "quiz_id": {
      "type": "string",
      "description": "Reference to the quiz"
    },
    "room_code": {
      "type": "string"
    },
    "status": {
      "type": "string",
      "enum": [
        "waiting",
        "in_progress",
        "question_results",
        "finished"
      ],
      "default": "waiting"
    },
    "current_question_index": {
      "type": "number",
      "default": 0
    },
    "players": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "user_id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "score": {
            "type": "number",
            "default": 0
          },
          "avatar": {
            "type": "object"
          }
        }
      }
    },
    "answers": {
      "type": "array",
      "description": "All player answers",
      "items": {
        "type": "object",
        "properties": {
          "user_id": {
            "type": "string"
          },
          "question_id": {
            "type": "string"
          },
          "selected_choices": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "is_correct": {
            "type": "boolean"
          },
          "points_earned": {
            "type": "number"
          },
          "time_taken": {
            "type": "number"
          }
        }
      }
    },
    "host_email": {
      "type": "string"
    }
  },
  "required": [
    "quiz_id",
    "room_code"
  ]
}