export const hospitalitySchema = {
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://schemas.hotel-analytics.ai/hospitality-call.schema.json",
  "title": "Hospitality Call Intelligence Dataset",
  "type": "object",
  "additionalProperties": false,

  "required": [
    "project",
    "version",
    "generated_at",
    "schema_notes",
    "calls"
  ],

  "properties": {

    "project": { "type": "string" },

    "version": { "type": "string" },

    "generated_at": {
      "type": "string",
      "format": "date-time"
    },

    "schema_notes": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "description",
        "caller_type_values",
        "resolution_status_values",
        "sentiment_values"
      ],
      "properties": {

        "description": { "type": "string" },

        "caller_type_values": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "guest",
              "hotel_staff",
              "management",
              "vendor",
              "unknown"
            ]
          }
        },

        "resolution_status_values": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "resolved",
              "partially_resolved",
              "unresolved",
              "escalated"
            ]
          }
        },

        "sentiment_values": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "positive",
              "neutral",
              "frustrated",
              "angry",
              "anxious",
              "mixed"
            ]
          }
        }
      }
    },

    "calls": {
      "type": "array",
      "items": { "$ref": "#/$defs/call" }
    }
  },

  "$defs": {

    "call": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "call_id",
        "pbx",
        "transcript"
      ],

      "properties": {

        "call_id": {
          "type": "string",
          "pattern": "^CALL-HTL-[0-9]{4}$"
        },

        "pbx": { "$ref": "#/$defs/pbx" },

        "transcript": { "$ref": "#/$defs/transcript" },

        "derived_metadata": { "$ref": "#/$defs/derived_metadata" },

        "insights_report": { "$ref": "#/$defs/insights_report" }
      }
    },

    "pbx": {
      "type": "object",
      "additionalProperties": false,

      "required": [
        "system",
        "asterisk_uniqueid",
        "linkedid",
        "recording_filename",
        "recording_path",
        "cdr"
      ],

      "properties": {

        "system": {
          "type": "string",
          "enum": ["FreePBX", "Asterisk"]
        },

        "asterisk_uniqueid": { "type": "string" },

        "linkedid": { "type": "string" },

        "recording_filename": { "type": "string" },

        "recording_path": { "type": "string" },

        "cdr": { "$ref": "#/$defs/cdr" },

        "routing_events": {
          "type": "array",
          "items": { "$ref": "#/$defs/routing_event" }
        }
      }
    },

    "cdr": {
      "type": "object",
      "additionalProperties": false,

      "required": [
        "direction",
        "caller_number",
        "destination_extension",
        "call_start",
        "call_end",
        "total_duration_seconds",
        "disposition"
      ],

      "properties": {

        "direction": {
          "type": "string",
          "enum": ["inbound", "outbound", "internal"]
        },

        "did": { "type": "string" },

        "caller_number": { "type": "string" },

        "caller_name": { "type": "string" },

        "destination_extension": { "type": "string" },

        "destination_label": { "type": "string" },

        "queue": { "type": "string" },

        "ring_group": { "type": "string" },

        "answered_by_extension": { "type": "string" },

        "answered_by_name": { "type": "string" },

        "call_start": {
          "type": "string",
          "format": "date-time"
        },

        "answer_time": {
          "type": "string",
          "format": "date-time"
        },

        "call_end": {
          "type": "string",
          "format": "date-time"
        },

        "total_duration_seconds": {
          "type": "integer",
          "minimum": 0
        },

        "billable_seconds": {
          "type": "integer",
          "minimum": 0
        },

        "hold_events": {
          "type": "integer",
          "minimum": 0
        },

        "hold_duration_seconds": {
          "type": "integer",
          "minimum": 0
        },

        "transfer_count": {
          "type": "integer",
          "minimum": 0
        },

        "disposition": {
          "type": "string",
          "enum": [
            "ANSWERED",
            "NO ANSWER",
            "BUSY",
            "FAILED",
            "CANCELLED"
          ]
        }
      }
    },

    "routing_event": {
      "type": "object",
      "additionalProperties": false,

      "required": [
        "sequence",
        "event_type",
        "timestamp"
      ],

      "properties": {

        "sequence": {
          "type": "integer",
          "minimum": 1
        },

        "event_type": {
          "type": "string",
          "enum": [
            "did_entry",
            "queue_enter",
            "agent_answer",
            "agent_join",
            "transfer",
            "attended_transfer",
            "voicemail",
            "hangup"
          ]
        },

        "target": { "type": "string" },

        "timestamp": {
          "type": "string",
          "format": "date-time"
        }
      }
    },

    "transcript": {
      "type": "object",
      "additionalProperties": false,

      "required": [
        "language",
        "transcript_confidence",
        "speaker_diarization",
        "segments"
      ],

      "properties": {

        "language": {
          "type": "string",
          "pattern": "^[a-z]{2}$"
        },

        "transcript_confidence": {
          "type": "number",
          "minimum": 0,
          "maximum": 1
        },

        "speaker_diarization": { "type": "boolean" },

        "segments": {
          "type": "array",
          "items": { "$ref": "#/$defs/segment" }
        },

        "full_text": { "type": "string" }
      }
    },

    "segment": {
      "type": "object",
      "additionalProperties": false,

      "required": [
        "start_sec",
        "end_sec",
        "speaker",
        "text"
      ],

      "properties": {

        "start_sec": {
          "type": "number",
          "minimum": 0
        },

        "end_sec": {
          "type": "number",
          "minimum": 0
        },

        "speaker": {
          "type": "string",
          "enum": [
            "agent",
            "caller",
            "manager",
            "maintenance",
            "housekeeping",
            "unknown"
          ]
        },

        "speaker_name": { "type": "string" },

        "text": { "type": "string" }
      }
    },

    "derived_metadata": {
      "type": "object",
      "additionalProperties": false,

      "properties": {

        "caller_profile": {
          "type": "object",
          "properties": {
            "caller_type": {
              "type": "string",
              "enum": [
                "guest",
                "hotel_staff",
                "management",
                "vendor",
                "unknown"
              ]
            }
          }
        },

        "intent_classification": {
          "type": "object",
          "properties": {

            "primary_intent": {
              "type": "string",
              "enum": [
                "reservation_request",
                "group_reservation_request",
                "reservation_modification",
                "reservation_cancellation",
                "billing_dispute",
                "folio_request",
                "maintenance_request",
                "housekeeping_request",
                "room_service_request",
                "amenity_inquiry",
                "parking_inquiry",
                "airport_shuttle_inquiry",
                "early_check_in_request",
                "late_check_out_request",
                "lost_and_found",
                "complaint",
                "general_information"
              ]
            },

            "department_inferred": {
              "type": "string",
              "enum": [
                "front_desk",
                "reservations",
                "housekeeping",
                "maintenance",
                "food_and_beverage",
                "guest_services",
                "sales",
                "management"
              ]
            }
          }
        },

        "sentiment_analysis": {
          "type": "object",
          "properties": {

            "caller_sentiment": {
              "type": "string",
              "enum": [
                "positive",
                "neutral",
                "frustrated",
                "angry",
                "anxious",
                "mixed"
              ]
            }
          }
        }
      }
    },

    "insights_report": {
      "type": "object",
      "additionalProperties": false,

      "properties": {

        "primary_issue": {
          "type": "string",
          "enum": [
            "reservation_issue",
            "billing_issue",
            "room_maintenance",
            "housekeeping_service",
            "arrival_logistics",
            "parking",
            "transportation",
            "amenity_question",
            "guest_complaint",
            "lost_property"
          ]
        },

        "root_cause_category": {
          "type": "string",
          "enum": [
            "guest_request",
            "operational_delay",
            "staff_error",
            "system_issue",
            "facility_problem",
            "policy_limitation"
          ]
        }
      }
    }
  }
};
