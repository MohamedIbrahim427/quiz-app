{
  "name": "Quiz",
  "type": "object",
  "properties": {
    "title": {
      "type": "string",
      "description": "Quiz title"
    },
    "quiz_type": {
      "type": "string",
      "enum": [
        "assessment",
        "presentation",
        "video",
        "passage",
        "flashcards"
      ],
      "description": "Type of quiz"
    },
    "room_code": {
      "type": "string",
      "description": "Unique room code for joining"
    },
    "status": {
      "type": "string",
      "enum": [
        "draft",
        "active",
        "completed"
      ],
      "default": "draft"
    },
    "questions": {
      "type": "array",
      "description": "Array of question objects",
      "items": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string"
          },
          "type": {
            "type": "string",
            "enum": [
              "multiple_choice",
              "multi_select",
              "true_false"
            ]
          },
          "question_text": {
            "type": "string"
          },
          "choices": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string"
                },
                "text": {
                  "type": "string"
                },
                "is_correct": {
                  "type": "boolean"
                }
              }
            }
          },
          "allow_multi_select": {
            "type": "boolean",
            "default": false
          },
          "points": {
            "type": "number",
            "default": 1
          },
          "time_limit": {
            "type": "number",
            "default": 30
          }
        }
      }
    }
  },
  "required": [
    "title",
    "quiz_type"
  ]
}