#!/usr/bin/env python3
"""Send plain-text mail. Requires: pip install -e packages/omdaa-python"""
import os
import sys

api_key = os.environ.get("OMDAA_API_KEY")
mailbox_id = os.environ.get("OMDAA_MAILBOX_ID")
if not api_key or not mailbox_id:
    print("Set OMDAA_API_KEY and OMDAA_MAILBOX_ID.", file=sys.stderr)
    sys.exit(1)

from omdaa import OmdaaClient

client = OmdaaClient(api_key)
try:
    res = client.mail.send(
        {
            "mailboxId": mailbox_id,
            "to": [os.environ.get("OMDAA_MAIL_TO", "recipient@example.com")],
            "subject": "Omdaa Mail test",
            "text": "Hello from examples/mail/send-text.py",
        }
    )
    print(res)
except Exception as e:
    print(e, file=sys.stderr)
    sys.exit(1)