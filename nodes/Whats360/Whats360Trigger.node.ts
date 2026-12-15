import type {
	IHookFunctions,
	INodeType,
	INodeTypeDescription,
	IWebhookFunctions,
	IWebhookResponseData,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';

export class Whats360Trigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Whats360 Trigger',
		name: 'whats360Trigger',
		icon: { light: 'file:whats360.svg', dark: 'file:whats360.dark.svg' },
		group: ['trigger'],
		version: [1],
		description: 'Starts a workflow when Whats360 sends a webhook event',
		subtitle: 'WhatsApp events',
		defaults: {
			name: 'Whats360 Trigger',
		},
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		webhooks: [
			{
				name: 'default',
				httpMethod: 'POST',
				responseMode: 'onReceived',
				path: 'webhook',
			},
		],
		properties: [
			{
				displayName:
					'Copy this node webhook URL into an outgoing webhook in the Whats360 dashboard. Whats360 posts incoming messages, outgoing messages and send failures here.',
				name: 'notice',
				type: 'notice',
				default: '',
			},
		],
	};

	// Whats360 does not expose a public API to register a webhook for you, so the
	// receive URL is added by hand in the Whats360 dashboard. These methods keep the
	// node lifecycle honest: nothing is created or deleted on the Whats360 side.
	webhookMethods = {
		default: {
			async checkExists(this: IHookFunctions): Promise<boolean> {
				return true;
			},
			async create(this: IHookFunctions): Promise<boolean> {
				return true;
			},
			async delete(this: IHookFunctions): Promise<boolean> {
				return true;
			},
		},
	};

	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		const body = this.getBodyData();
		const headers = this.getHeaderData();
		const query = this.getQueryData();

		return {
			workflowData: [this.helpers.returnJsonArray([{ body, headers, query }])],
		};
	}
}
