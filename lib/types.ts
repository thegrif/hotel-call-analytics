export interface CallData {
  call_id: string;
  pbx: {
    system: string;
    asterisk_uniqueid?: string;
    linkedid?: string;
    recording_filename?: string;
    recording_path?: string;
    cdr: {
      direction: string;
      did?: string;
      caller_number: string;
      caller_name: string;
      destination_extension: string;
      destination_label: string;
      queue?: string;
      ring_group?: string;
      answered_by_extension?: string;
      answered_by_name: string;
      call_start: string;
      answer_time?: string;
      call_end: string;
      total_duration_seconds: number;
      billable_seconds?: number;
      hold_events?: number;
      hold_duration_seconds?: number;
      transfer_count?: number;
      disposition: string;
    };
    routing_events?: Array<{
      sequence: number;
      event_type: string;
      target: string;
      timestamp: string;
    }>;
  };
  transcript: {
    language?: string;
    transcript_confidence?: number;
    speaker_diarization?: boolean;
    full_text: string;
    segments: Array<{
      start_sec: number;
      end_sec: number;
      speaker: string;
      speaker_name: string;
      text: string;
    }>;
  };
  derived_metadata: {
    caller_profile: {
      caller_type: string;
      vip_indicator?: boolean;
      loyalty_member_mentioned?: boolean;
    };
    intent_classification: {
      primary_intent: string;
      secondary_intents?: string[];
      department_inferred: string;
    };
    sentiment_analysis: {
      caller_sentiment: string;
      agent_sentiment?: string;
      sentiment_trajectory?: string;
    };
  };
  insights_report: {
    executive_summary?: string;
    primary_issue?: string;
    secondary_issues?: string[];
    root_cause_category?: string;
    agent_performance?: {
      courtesy_score?: number;
      policy_adherence_score?: number;
      resolution_score?: number;
      upsell_opportunity_missed?: boolean;
    };
    dashboard_metrics?: {
      call_bucket?: string;
      issue_family?: string;
      resolved_on_first_contact?: boolean;
      escalated?: boolean;
      transfer_required?: boolean;
      friction_score?: number;
      guest_effort_score?: number;
    };
  };
}

export interface Dataset {
  project: string;
  version: string;
  generated_at: string;
  ontology?: any;
  calls: CallData[];
}
