# Send Universal

Use **Message: Send Universal** for endpoints the node does not cover, such as campaigns.

| Field | Notes |
| --- | --- |
| Endpoint | Path after `/api/v1`, for example `/campaigns/status` |
| Method | `GET` or `POST` |
| Query Parameters | Name and value pairs, sent as the query string |
| Body | JSON body, sent with `POST` |

The token is added automatically. Add `instance_id` as a query parameter when the endpoint needs it.

## Example: read campaign status

- Endpoint: `/campaigns/status`
- Method: `GET`
- Query Parameters: `instance_id` = your device ID, `campaign_id` = `{{ $json.campaign_id }}`

## Example: create a campaign

- Endpoint: `/campaigns/create`
- Method: `POST`
- Query Parameters: `instance_id` = your device ID
- Body:

```json
{ "name": "evening-offer", "message_content": "Hello {{name}}, our offer ends tonight." }
```

## Example: add recipients

- Endpoint: `/campaigns/recipients`
- Method: `POST`
- Query Parameters: `instance_id`, `campaign_id`
- Body: the recipients payload documented in <https://github.com/whats360-api/whats360-api-docs>

Endpoint paths and payloads are listed in the API reference: <https://github.com/whats360-api/whats360-api-docs/blob/main/api-reference.md>
