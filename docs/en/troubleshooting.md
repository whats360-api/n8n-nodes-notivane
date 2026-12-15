# Troubleshooting

| What you see | What it means | What to do |
| --- | --- | --- |
| `401` on the credential test | Token wrong, expired or revoked | Copy a fresh token from the dashboard and save the credential again |
| `No device ID set` | The credential has no Default Device ID and the operation did not set one | Add the device ID to the credential |
| `success: false` with an error message | Whats360 rejected the request | Read the message. It usually names the missing or invalid parameter |
| Media message not delivered | The media URL is not directly reachable | Open the URL in a private window. It must return the file, not a page |
| Messages fail on a disconnected device | The device lost its WhatsApp link | Run **Device: Connect**, then **Get QR** and scan again |
| Nothing arrives at the trigger | The webhook URL is not registered, or the workflow is inactive | Paste the URL into an outgoing webhook in the dashboard and activate the workflow |
| Trigger receives an unexpected payload | The event is not one you handle | Add an **IF** node and filter on `body` |

## Support

- Email: info@whats360.live
- WhatsApp: +201030741766
