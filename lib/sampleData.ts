export const sampleData = {
  "project": "hotel_call_intelligence_mock_dataset",
  "version": "2.0",
  "generated_at": "2026-03-09T13:00:00Z",
  "ontology": {
    "description": "Mock hotel call dataset combining FreePBX/Asterisk metadata, transcript content, AI-derived metadata, and post-call insights."
  },
  "calls": [
    {
      "call_id": "CALL-HTL-0001",
      "pbx": {
        "system": "FreePBX",
        "asterisk_uniqueid": "1741532401.101",
        "linkedid": "1741532401.101",
        "recording_filename": "in-20260309-080001-15551234567-6001.wav",
        "recording_path": "/var/spool/asterisk/monitor/2026/03/09/in-20260309-080001-15551234567-6001.wav",
        "cdr": {
          "direction": "inbound",
          "did": "+1-555-400-1000",
          "caller_number": "+1-555-123-4567",
          "caller_name": "Sarah Martinez",
          "destination_extension": "6001",
          "destination_label": "Front Desk Main Queue",
          "queue": "frontdesk_q",
          "ring_group": "frontdesk_all",
          "answered_by_extension": "201",
          "answered_by_name": "Emily Carter",
          "call_start": "2026-03-09T08:00:01Z",
          "answer_time": "2026-03-09T08:00:12Z",
          "call_end": "2026-03-09T08:03:34Z",
          "total_duration_seconds": 213,
          "billable_seconds": 202,
          "hold_events": 1,
          "hold_duration_seconds": 18,
          "transfer_count": 0,
          "disposition": "ANSWERED"
        },
        "routing_events": [
          {
            "sequence": 1,
            "event_type": "did_entry",
            "target": "Main Reservations / Front Desk DID",
            "timestamp": "2026-03-09T08:00:01Z"
          },
          {
            "sequence": 2,
            "event_type": "queue_enter",
            "target": "frontdesk_q",
            "timestamp": "2026-03-09T08:00:03Z"
          },
          {
            "sequence": 3,
            "event_type": "agent_answer",
            "target": "ext-201 Emily Carter",
            "timestamp": "2026-03-09T08:00:12Z"
          }
        ]
      },
      "transcript": {
        "language": "en",
        "transcript_confidence": 0.96,
        "speaker_diarization": true,
        "segments": [
          {
            "start_sec": 0,
            "end_sec": 9,
            "speaker": "agent",
            "speaker_name": "Emily Carter",
            "text": "Thank you for calling the Grand Crescent Hotel, this is Emily at the front desk. How may I help you?"
          },
          {
            "start_sec": 10,
            "end_sec": 24,
            "speaker": "caller",
            "speaker_name": "Sarah Martinez",
            "text": "Hi, this is Sarah Martinez. I’m checking in this afternoon and wanted to see if early check-in is possible."
          },
          {
            "start_sec": 25,
            "end_sec": 45,
            "speaker": "agent",
            "speaker_name": "Emily Carter",
            "text": "Absolutely, let me pull up your reservation. Can you confirm the last name Martinez and arrival for today?"
          },
          {
            "start_sec": 46,
            "end_sec": 61,
            "speaker": "caller",
            "speaker_name": "Sarah Martinez",
            "text": "Yes, that’s right. I should be there around eleven thirty instead of three."
          },
          {
            "start_sec": 62,
            "end_sec": 91,
            "speaker": "agent",
            "speaker_name": "Emily Carter",
            "text": "I do see your reservation for a king room. The room is not guaranteed to be ready that early, but I can add an early arrival note and we can prioritize housekeeping."
          },
          {
            "start_sec": 92,
            "end_sec": 110,
            "speaker": "caller",
            "speaker_name": "Sarah Martinez",
            "text": "That would be great. Also, is the airport shuttle still running?"
          },
          {
            "start_sec": 111,
            "end_sec": 136,
            "speaker": "agent",
            "speaker_name": "Emily Carter",
            "text": "Yes, it runs every thirty minutes from six a.m. to ten p.m. Pickup is at Terminal B, zone three."
          },
          {
            "start_sec": 137,
            "end_sec": 153,
            "speaker": "caller",
            "speaker_name": "Sarah Martinez",
            "text": "Perfect, thank you. That answers everything."
          },
          {
            "start_sec": 154,
            "end_sec": 164,
            "speaker": "agent",
            "speaker_name": "Emily Carter",
            "text": "Happy to help. We’ll look forward to seeing you later today."
          }
        ],
        "full_text": "Agent: Thank you for calling the Grand Crescent Hotel, this is Emily at the front desk. How may I help you? Caller: Hi, this is Sarah Martinez. I’m checking in this afternoon and wanted to see if early check-in is possible. Agent: Absolutely, let me pull up your reservation. Can you confirm the last name Martinez and arrival for today? Caller: Yes, that’s right. I should be there around eleven thirty instead of three. Agent: I do see your reservation for a king room. The room is not guaranteed to be ready that early, but I can add an early arrival note and we can prioritize housekeeping. Caller: That would be great. Also, is the airport shuttle still running? Agent: Yes, it runs every thirty minutes from six a.m. to ten p.m. Pickup is at Terminal B, zone three. Caller: Perfect, thank you. That answers everything. Agent: Happy to help. We’ll look forward to seeing you later today."
      },
      "derived_metadata": {
        "caller_profile": {
          "caller_type": "guest",
          "vip_indicator": false,
          "loyalty_member_mentioned": false
        },
        "intent_classification": {
          "primary_intent": "early_check_in_request",
          "secondary_intents": [
            "airport_shuttle_inquiry"
          ],
          "department_inferred": "front_desk"
        },
        "sentiment_analysis": {
          "caller_sentiment": "positive",
          "agent_sentiment": "positive",
          "sentiment_trajectory": "neutral_to_positive"
        }
      },
      "insights_report": {
        "executive_summary": "Incoming guest requested early check-in and airport shuttle information. Agent handled both requests without transfer and set expectation that room readiness was not guaranteed.",
        "primary_issue": "arrival_logistics",
        "secondary_issues": [
          "transportation"
        ],
        "root_cause_category": "guest_request",
        "agent_performance": {
          "courtesy_score": 4.8,
          "policy_adherence_score": 5.0,
          "resolution_score": 5.0,
          "upsell_opportunity_missed": false
        },
        "dashboard_metrics": {
          "call_bucket": "pre_arrival",
          "issue_family": "logistics",
          "resolved_on_first_contact": true,
          "escalated": false,
          "transfer_required": false,
          "friction_score": 1.2,
          "guest_effort_score": 1.5
        }
      }
    },
    {
      "call_id": "CALL-HTL-1042",
      "pbx": {
        "system": "FreePBX",
        "asterisk_uniqueid": "1741535401.202",
        "linkedid": "1741535401.202",
        "recording_filename": "in-20260309-090001-15559876543-6002.wav",
        "recording_path": "/var/spool/asterisk/monitor/2026/03/09/in-20260309-090001-15559876543-6002.wav",
        "cdr": {
          "direction": "inbound",
          "did": "+1-555-400-1000",
          "caller_number": "+1-555-987-6543",
          "caller_name": "Michael Chen",
          "destination_extension": "6002",
          "destination_label": "Housekeeping",
          "queue": "housekeeping_q",
          "ring_group": "housekeeping_all",
          "answered_by_extension": "305",
          "answered_by_name": "David Smith",
          "call_start": "2026-03-09T09:00:01Z",
          "answer_time": "2026-03-09T09:00:45Z",
          "call_end": "2026-03-09T09:05:12Z",
          "total_duration_seconds": 311,
          "billable_seconds": 266,
          "hold_events": 2,
          "hold_duration_seconds": 120,
          "transfer_count": 1,
          "disposition": "ANSWERED"
        },
        "routing_events": [
          {
            "sequence": 1,
            "event_type": "did_entry",
            "target": "Main Reservations / Front Desk DID",
            "timestamp": "2026-03-09T09:00:01Z"
          },
          {
            "sequence": 2,
            "event_type": "transfer",
            "target": "housekeeping_q",
            "timestamp": "2026-03-09T09:00:20Z"
          },
          {
            "sequence": 3,
            "event_type": "agent_answer",
            "target": "ext-305 David Smith",
            "timestamp": "2026-03-09T09:00:45Z"
          }
        ]
      },
      "transcript": {
        "language": "en",
        "transcript_confidence": 0.92,
        "speaker_diarization": true,
        "segments": [
          {
            "start_sec": 0,
            "end_sec": 8,
            "speaker": "agent",
            "speaker_name": "David Smith",
            "text": "Housekeeping, this is David. How can I help you?"
          },
          {
            "start_sec": 9,
            "end_sec": 20,
            "speaker": "caller",
            "speaker_name": "Michael Chen",
            "text": "Hi, I'm in room 412. The air conditioning is making a really loud rattling noise and it's quite warm in here."
          },
          {
            "start_sec": 21,
            "end_sec": 35,
            "speaker": "agent",
            "speaker_name": "David Smith",
            "text": "I'm sorry to hear that, Mr. Chen. Let me check with maintenance to see if someone can come up right away. Can I place you on a brief hold?"
          },
          {
            "start_sec": 36,
            "end_sec": 40,
            "speaker": "caller",
            "speaker_name": "Michael Chen",
            "text": "Yes, please."
          },
          {
            "start_sec": 160,
            "end_sec": 175,
            "speaker": "agent",
            "speaker_name": "David Smith",
            "text": "Thank you for holding. I've dispatched a maintenance technician to your room. They should be there within 15 minutes."
          },
          {
            "start_sec": 176,
            "end_sec": 185,
            "speaker": "caller",
            "speaker_name": "Michael Chen",
            "text": "Okay, thank you. I appreciate the quick response."
          },
          {
            "start_sec": 186,
            "end_sec": 195,
            "speaker": "agent",
            "speaker_name": "David Smith",
            "text": "You're welcome. Please let us know if there's anything else you need."
          }
        ],
        "full_text": "Agent: Housekeeping, this is David. How can I help you? Caller: Hi, I'm in room 412. The air conditioning is making a really loud rattling noise and it's quite warm in here. Agent: I'm sorry to hear that, Mr. Chen. Let me check with maintenance to see if someone can come up right away. Can I place you on a brief hold? Caller: Yes, please. Agent: Thank you for holding. I've dispatched a maintenance technician to your room. They should be there within 15 minutes. Caller: Okay, thank you. I appreciate the quick response. Agent: You're welcome. Please let us know if there's anything else you need."
      },
      "derived_metadata": {
        "caller_profile": {
          "caller_type": "guest",
          "vip_indicator": false,
          "loyalty_member_mentioned": false
        },
        "intent_classification": {
          "primary_intent": "maintenance_request",
          "secondary_intents": [],
          "department_inferred": "maintenance"
        },
        "sentiment_analysis": {
          "caller_sentiment": "frustrated",
          "agent_sentiment": "neutral",
          "sentiment_trajectory": "frustrated_to_neutral"
        }
      },
      "insights_report": {
        "executive_summary": "Guest reported a noisy and malfunctioning AC unit. Agent placed guest on hold to coordinate with maintenance, then confirmed a technician would arrive within 15 minutes.",
        "primary_issue": "room_maintenance",
        "secondary_issues": [],
        "root_cause_category": "facility_problem",
        "agent_performance": {
          "courtesy_score": 4.5,
          "policy_adherence_score": 4.8,
          "resolution_score": 4.0,
          "upsell_opportunity_missed": false
        },
        "dashboard_metrics": {
          "call_bucket": "in_house",
          "issue_family": "facilities",
          "resolved_on_first_contact": false,
          "escalated": true,
          "transfer_required": true,
          "friction_score": 3.5,
          "guest_effort_score": 3.0
        }
      }
    },
    {
      "call_id": "CALL-HTL-2055",
      "pbx": {
        "system": "FreePBX",
        "asterisk_uniqueid": "1741538401.303",
        "linkedid": "1741538401.303",
        "recording_filename": "in-20260309-100001-15552223333-6003.wav",
        "recording_path": "/var/spool/asterisk/monitor/2026/03/09/in-20260309-100001-15552223333-6003.wav",
        "cdr": {
          "direction": "inbound",
          "did": "+1-555-400-1000",
          "caller_number": "+1-555-222-3333",
          "caller_name": "Amanda Lewis",
          "destination_extension": "6003",
          "destination_label": "Reservations",
          "queue": "reservations_q",
          "ring_group": "reservations_all",
          "answered_by_extension": "402",
          "answered_by_name": "Jessica Taylor",
          "call_start": "2026-03-09T10:00:01Z",
          "answer_time": "2026-03-09T10:00:05Z",
          "call_end": "2026-03-09T10:04:20Z",
          "total_duration_seconds": 259,
          "billable_seconds": 254,
          "hold_events": 0,
          "hold_duration_seconds": 0,
          "transfer_count": 0,
          "disposition": "ANSWERED"
        },
        "routing_events": [
          {
            "sequence": 1,
            "event_type": "did_entry",
            "target": "Main Reservations / Front Desk DID",
            "timestamp": "2026-03-09T10:00:01Z"
          },
          {
            "sequence": 2,
            "event_type": "queue_enter",
            "target": "reservations_q",
            "timestamp": "2026-03-09T10:00:02Z"
          },
          {
            "sequence": 3,
            "event_type": "agent_answer",
            "target": "ext-402 Jessica Taylor",
            "timestamp": "2026-03-09T10:00:05Z"
          }
        ]
      },
      "transcript": {
        "language": "en",
        "transcript_confidence": 0.98,
        "speaker_diarization": true,
        "segments": [
          {
            "start_sec": 0,
            "end_sec": 6,
            "speaker": "agent",
            "speaker_name": "Jessica Taylor",
            "text": "Reservations, this is Jessica. How can I help you plan your stay?"
          },
          {
            "start_sec": 7,
            "end_sec": 18,
            "speaker": "caller",
            "speaker_name": "Amanda Lewis",
            "text": "Hi, I need to cancel a reservation for next weekend. My confirmation number is 88492."
          },
          {
            "start_sec": 19,
            "end_sec": 30,
            "speaker": "agent",
            "speaker_name": "Jessica Taylor",
            "text": "I can certainly help with that. Let me pull up confirmation 88492. Is this for Amanda Lewis?"
          },
          {
            "start_sec": 31,
            "end_sec": 34,
            "speaker": "caller",
            "speaker_name": "Amanda Lewis",
            "text": "Yes, it is."
          },
          {
            "start_sec": 35,
            "end_sec": 50,
            "speaker": "agent",
            "speaker_name": "Jessica Taylor",
            "text": "Okay, I see your reservation for a double queen room arriving on the 15th. Since you're cancelling more than 48 hours in advance, there is no cancellation fee."
          },
          {
            "start_sec": 51,
            "end_sec": 58,
            "speaker": "caller",
            "speaker_name": "Amanda Lewis",
            "text": "Oh, that's a relief. Yes, please go ahead and cancel it."
          },
          {
            "start_sec": 59,
            "end_sec": 75,
            "speaker": "agent",
            "speaker_name": "Jessica Taylor",
            "text": "I've processed that cancellation for you. You should receive an email confirmation shortly. Is there anything else I can assist you with today?"
          },
          {
            "start_sec": 76,
            "end_sec": 80,
            "speaker": "caller",
            "speaker_name": "Amanda Lewis",
            "text": "No, that's all. Thank you for your help."
          },
          {
            "start_sec": 81,
            "end_sec": 85,
            "speaker": "agent",
            "speaker_name": "Jessica Taylor",
            "text": "You're welcome. Have a wonderful day."
          }
        ],
        "full_text": "Agent: Reservations, this is Jessica. How can I help you plan your stay? Caller: Hi, I need to cancel a reservation for next weekend. My confirmation number is 88492. Agent: I can certainly help with that. Let me pull up confirmation 88492. Is this for Amanda Lewis? Caller: Yes, it is. Agent: Okay, I see your reservation for a double queen room arriving on the 15th. Since you're cancelling more than 48 hours in advance, there is no cancellation fee. Caller: Oh, that's a relief. Yes, please go ahead and cancel it. Agent: I've processed that cancellation for you. You should receive an email confirmation shortly. Is there anything else I can assist you with today? Caller: No, that's all. Thank you for your help. Agent: You're welcome. Have a wonderful day."
      },
      "derived_metadata": {
        "caller_profile": {
          "caller_type": "guest",
          "vip_indicator": false,
          "loyalty_member_mentioned": false
        },
        "intent_classification": {
          "primary_intent": "reservation_cancellation",
          "secondary_intents": [],
          "department_inferred": "reservations"
        },
        "sentiment_analysis": {
          "caller_sentiment": "neutral",
          "agent_sentiment": "positive",
          "sentiment_trajectory": "neutral_to_positive"
        }
      },
      "insights_report": {
        "executive_summary": "Guest called to cancel an upcoming reservation. Agent successfully processed the cancellation without penalty as it was outside the 48-hour window.",
        "primary_issue": "reservation_issue",
        "secondary_issues": [],
        "root_cause_category": "guest_request",
        "agent_performance": {
          "courtesy_score": 5.0,
          "policy_adherence_score": 5.0,
          "resolution_score": 5.0,
          "upsell_opportunity_missed": false
        },
        "dashboard_metrics": {
          "call_bucket": "pre_arrival",
          "issue_family": "reservations",
          "resolved_on_first_contact": true,
          "escalated": false,
          "transfer_required": false,
          "friction_score": 1.0,
          "guest_effort_score": 1.0
        }
      }
    }
  ]
};
