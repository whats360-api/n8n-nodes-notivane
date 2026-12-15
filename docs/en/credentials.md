# Credentials

## What you need

| Field | Where it comes from |
| --- | --- |
| Access Token | Notivane dashboard, developer area, **Set Token** |
| Default Device ID | Notivane dashboard, **Devices** page, the `instance_id` of the WhatsApp number |

The token is shown once when you create it. Store it before you leave the page.

## Create the credential in n8n

1. Open any Notivane node and select **Credential to connect with > Create new credential**.
2. Paste the token into **Access Token**. The field is masked.
3. Paste the device ID into **Default Device ID**. This is optional, but without it every message and device operation fails with a message asking for a device ID.
4. Select **Save**. n8n runs the credential test immediately.

## How the credential test works

The test sends `GET https://whats360.live/api/v1/instances` with your token.

- A valid token returns the device list, and the credential saves.
- An invalid or expired token returns `401`, and n8n shows the error on the credential.

## Where the token is used

Every request sends the token as the `token` query parameter. n8n stores credentials encrypted and fills the token for you, so you never write it in a node field.

Do not copy the token into a **Send Universal** query parameter or a Set node. Anything in a node field is stored in the workflow and appears in execution data.

## Multiple devices

One credential holds one default device. If you send from several WhatsApp numbers, create one credential per device and pick the matching credential on each node.
