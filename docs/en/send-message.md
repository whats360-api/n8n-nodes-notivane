# Send messages

All message operations are under **Resource: Message**.

## Chat ID

The chat ID (`jid`) identifies the WhatsApp conversation:

- Normal number: `201234567890@s.whatsapp.net`
- Build it from a field: `{{ $json.phone }}@s.whatsapp.net`

Strip spaces, dashes and a leading `+` before you build the chat ID.

## Send Text

| Field | Notes |
| --- | --- |
| Chat ID | Required |
| Message | Required, plain text |

Calls `GET /api/v1/send-text` with `instance_id`, `jid` and `msg`.

## Send Image, Video, Audio, Document

| Field | Notes |
| --- | --- |
| Chat ID | Required |
| Image / Video / Audio / Document URL | Required, a direct public link |
| Additional Fields > Caption | Image, video and document only |

Calls `/send-image`, `/send-video`, `/send-audio` and `/send-doc`. Media links must be directly reachable: a page that wraps the file in HTML does not work.

## Output

The node returns the `response` object from Whats360 together with `success`. When Whats360 answers with `success: false`, the node fails the item with the API error message instead of returning a silent success.

## Sending to many people

Loop with a **Split In Batches** node or use the campaign endpoints through **Send Universal**. WhatsApp limits apply to the device, so keep a delay between messages.
