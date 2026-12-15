# Devices

A device is a WhatsApp number linked to your Whats360 account. Every device has an `instance_id`.

## Operations

| Operation | Endpoint | Effect |
| --- | --- | --- |
| Get Many | `GET /instances` | Lists the devices on the account |
| Get Status | `GET /instances/status` | Reads the connection state |
| Connect | `GET /instances/connect` | Starts the device and produces a QR code |
| Disconnect | `GET /instances/disconnect` | Stops the device |
| Get QR | `GET /instances/qr` | Returns the QR code as JSON |
| Create | `GET /instances/create` | Creates a device from a device ID and an optional name |
| Delete | `GET /instances/delete` | Deletes the device |

`Connect`, `Disconnect` and `Delete` change real state. A deleted device stops sending messages immediately, and reconnecting needs the phone again.

## Linking a number

1. **Device: Connect** on the device.
2. **Device: Get QR** to read the QR payload.
3. Scan the code from WhatsApp on the phone: **Linked devices > Link a device**.

The QR code expires. If scanning fails, run **Connect** again and read a fresh code.

## Delete returns a confirmation

The delete operation returns `{ "deleted": true, "instanceId": "...", "response": ... }` so the next node always receives one item.
