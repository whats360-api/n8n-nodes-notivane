# n8n-nodes-notivane

An [n8n](https://n8n.io) community node for [Notivane](https://whats360.live), the WhatsApp Business platform for teams: shared inbox, AI bot and bulk campaigns.

This package adds two nodes:

- **Notivane**: sends text, image, video, audio and document messages, manages WhatsApp devices, and calls any Notivane API endpoint.
- **Notivane Trigger**: starts a workflow when Notivane posts an incoming message, an outgoing message or a send failure to your webhook URL.

[n8n](https://n8n.io) is a fair-code licensed workflow automation platform.

## Installation

### Self-hosted n8n

1. Open your n8n instance and go to **Settings > Community nodes**.
2. Select **Install a community node**.
3. Enter `n8n-nodes-notivane` and confirm.

### n8n Cloud

On n8n Cloud, community nodes can only be installed from the nodes panel after n8n has verified the package. Search for **Notivane** in the nodes panel.

## Credentials

You need an API token and the ID of the WhatsApp device that sends the messages.

1. Sign in to the [Notivane dashboard](https://whats360.live).
2. Open the developer area and select **Set Token** to copy your API token. The token is shown once, so store it safely.
3. Open the **Devices** page and copy the device ID (`instance_id`) of the WhatsApp number you want to use.
4. In n8n, create a **Notivane API** credential and paste both values.
   - **Access Token**. the token from step 2.
   - **Default Device ID**. the device ID from step 3. Every node operation uses it unless you set one per operation.

The credential test calls `GET /api/v1/instances`, so a wrong or expired token fails immediately with a clear message.

## Nodes

### Notivane

**Resource: Message**

| Operation | What it does |
| --- | --- |
| Send Text | Sends a text message to a chat ID |
| Send Image | Sends an image from a public URL, with an optional caption |
| Send Video | Sends a video from a public URL, with an optional caption |
| Send Audio | Sends an audio file from a public URL |
| Send Document | Sends a document from a public URL, with an optional caption |
| Send Universal | Calls any Notivane endpoint with your own query parameters and JSON body |

The chat ID (`jid`) is the WhatsApp ID of the recipient. For a normal number use `<number>@s.whatsapp.net`, for example `201234567890@s.whatsapp.net`.

**Resource: Device**

| Operation | What it does |
| --- | --- |
| Get Many | Lists the WhatsApp devices on the account |
| Get Status | Reads the connection status of a device |
| Connect | Starts a device and generates its QR code |
| Disconnect | Stops a connected device |
| Get QR | Reads the QR code of a device as JSON |
| Create | Creates a device |
| Delete | Deletes a device |

`Connect`, `Disconnect` and `Delete` change real device state. Test them on a device you can afford to interrupt.

### Notivane Trigger

Add the trigger node, copy its webhook URL, then create an outgoing webhook in the Notivane dashboard and paste the URL there. Notivane posts every message event to that URL.

The node returns the webhook `body`, `headers` and `query` for each request. The outgoing payload from Notivane contains `phone`, `sender_name`, `message`, `message_id`, `chat_jid`, `timestamp`, `media_url` and `instance_id`.

## Example workflows

### Send an order confirmation

1. **Shopify Trigger**. new order.
2. **Notivane**. Message: Send Text.
   - Chat ID: `{{ $json.customer.phone }}@s.whatsapp.net`
   - Message: `Your order #{{ $json.order_number }} is confirmed.`

### Alert the team on a failed send

1. **Notivane Trigger**. webhook URL pasted into a Notivane outgoing webhook.
2. **IF**. check the incoming payload for a failed send.
3. **Slack**. post the message to your support channel.

### Send a campaign summary as a document

1. **Schedule Trigger**. every morning at 8.
2. **Google Sheets**. read yesterday's campaign stats.
3. **Notivane**. Message: Send Document, with the report URL as Document URL.

An importable workflow is in [docs/examples/notivane-workflow.json](docs/examples/notivane-workflow.json): the Notivane Trigger passes the webhook payload to **Notivane**, which replies with Send Text to `{{ $json.body.chat_jid }}`.

## Documentation

| Page | What it covers |
| --- | --- |
| [Index](docs/en/README.md) | Overview of every page |
| [Credentials](docs/en/credentials.md) | Token, device ID and the credential test |
| [Send messages](docs/en/send-message.md) | Text, image, video, audio and document messages |
| [Devices](docs/en/devices.md) | List, create, connect, disconnect and delete devices |
| [Universal](docs/en/universal.md) | Call any Notivane endpoint |
| [Trigger](docs/en/trigger.md) | Receive webhook events |
| [Troubleshooting](docs/en/troubleshooting.md) | Common errors |

## API reference

- API documentation: [whats360-api-docs](https://github.com/whats360-api/whats360-api-docs)
- Webhook guide: [whats360-webhooks](https://github.com/whats360-api/whats360-webhooks)
- Base URL: `https://whats360.live/api/v1`

Every request sends the token as a query parameter, and most requests also send `instance_id`. Keep the token on the server: tokens in URLs can appear in logs.

## Support

- Email: info@whats360.live
- WhatsApp: +201030741766
- Website: <https://whats360.live>

## License

[MIT](LICENSE.md)
