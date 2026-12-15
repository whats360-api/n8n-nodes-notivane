# Trigger

The **Notivane Trigger** node starts a workflow when Notivane posts to a webhook URL.

## Set it up

1. Add the **Notivane Trigger** node to the canvas.
2. Copy the webhook URL shown on the node.
3. In the Notivane dashboard, create an outgoing webhook and paste the URL.
4. Activate the workflow, then send a test message to the connected number.

Notivane has no public endpoint for registering webhooks, so the URL is added by hand. The node does not create or delete anything on the Notivane side.

## What arrives

Each request produces one item:

| Field | Content |
| --- | --- |
| `body` | The JSON Notivane posted |
| `headers` | Request headers |
| `query` | Query string values |

The outgoing payload from Notivane carries `phone`, `sender_name`, `message`, `message_id`, `chat_jid`, `timestamp`, `media_url` and `instance_id`.

## Filter events

The node passes every payload through. To react to one kind of event, add an **IF** or **Switch** node after the trigger and check the fields you care about.

## Respond quickly

Notivane expects a fast `200 OK`. Keep the trigger early in the workflow and move slow work after it, or hand the work to a sub-workflow.
