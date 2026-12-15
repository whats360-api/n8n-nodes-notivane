# Trigger

The **Whats360 Trigger** node starts a workflow when Whats360 posts to a webhook URL.

## Set it up

1. Add the **Whats360 Trigger** node to the canvas.
2. Copy the webhook URL shown on the node.
3. In the Whats360 dashboard, create an outgoing webhook and paste the URL.
4. Activate the workflow, then send a test message to the connected number.

Whats360 has no public endpoint for registering webhooks, so the URL is added by hand. The node does not create or delete anything on the Whats360 side.

## What arrives

Each request produces one item:

| Field | Content |
| --- | --- |
| `body` | The JSON Whats360 posted |
| `headers` | Request headers |
| `query` | Query string values |

The outgoing payload from Whats360 carries `phone`, `sender_name`, `message`, `message_id`, `chat_jid`, `timestamp`, `media_url` and `instance_id`.

## Filter events

The node passes every payload through. To react to one kind of event, add an **IF** or **Switch** node after the trigger and check the fields you care about.

## Respond quickly

Whats360 expects a fast `200 OK`. Keep the trigger early in the workflow and move slow work after it, or hand the work to a sub-workflow.
