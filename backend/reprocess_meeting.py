"""Reprocess a failed meeting."""
import sys
from app.database import SessionLocal
from app.models import Meeting, MeetingStatus
from app.services.pipeline import process_meeting

if len(sys.argv) < 2:
    print("Usage: poetry run python reprocess_meeting.py <meeting_id>")
    sys.exit(1)

meeting_id = sys.argv[1]

# Check if meeting exists
db = SessionLocal()
try:
    meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
    if not meeting:
        print(f"Meeting {meeting_id} not found.")
        sys.exit(1)
    
    print(f"Found meeting: {meeting.title}")
    print(f"Current status: {meeting.status}")
    print(f"File path: {meeting.file_path}")
    
    # Reset status
    meeting.status = MeetingStatus.TRANSCRIBING.value
    meeting.error_message = None
    meeting.transcript = None
    meeting.summary_overview = None
    meeting.summary_decisions = None
    db.commit()
    print("\nResetting status to 'transcribing' and reprocessing...")
finally:
    db.close()

# Reprocess
try:
    process_meeting(meeting_id)
    print("✅ Processing complete! Check the meeting in the UI.")
except Exception as e:
    print(f"❌ Error during processing: {e}")
    sys.exit(1)
