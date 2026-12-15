import type {
	IHookFunctions,
	INodeType,
	INodeTypeDescription,
	IWebhookFunctions,
	IWebhookResponseData,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';

export class NotivaneTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Notivane Trigger',
		name: 'notivaneTrigger',
		icon: { light: 'file:notivane.svg', dark: 'file:notivane.dark.svg' },
		group: ['trigger'],
		version: [1],
		description: 'Starts a workflow when Notivane sends a webhook event',
		subtitle: 'WhatsApp events',
		defaults: {
			name: 'Notivane Trigger',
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
					'Copy this node webhook URL into an outgoing webhook in the Notivane dashboard. Notivane posts incoming messages, outgoing messages and send failures here.',
				name: 'notice',
				type: 'notice',
				default: '',
			},
		],
	};

	// Notivane does not expose a public API to register a webhook for you, so the
	// receive URL is added by hand in the Notivane dashboard. These methods keep the
	// node lifecycle honest: nothing is created or deleted on the Notivane side.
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
