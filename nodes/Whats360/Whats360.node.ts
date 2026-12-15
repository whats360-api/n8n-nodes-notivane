import type {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestMethods,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	JsonObject,
} from 'n8n-workflow';
import { NodeApiError, NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

const BASE_URL = 'https://whats360.live/api/v1';

async function whats360Request(
	this: IExecuteFunctions,
	endpoint: string,
	qs: IDataObject = {},
	method: IHttpRequestMethods = 'GET',
	body?: IDataObject,
	itemIndex = 0,
): Promise<IDataObject> {
	const options: IHttpRequestOptions = {
		method,
		url: `${BASE_URL}${endpoint}`,
		qs,
		json: true,
	};

	if (body !== undefined) {
		options.body = body;
	}

	let response: IDataObject;
	try {
		response = (await this.helpers.httpRequestWithAuthentication.call(
			this,
			'whats360Api',
			options,
		)) as IDataObject;
	} catch (error) {
		throw new NodeApiError(this.getNode(), error as JsonObject, { itemIndex });
	}

	if (response.success === false) {
		throw new NodeApiError(
			this.getNode(),
			{ message: String(response.error ?? 'Whats360 API request failed') },
			{ itemIndex, description: String(response.message ?? '') },
		);
	}

	return response;
}

function readInstanceId(
	credentialsInstanceId: string,
	itemIndex: number,
	ctx: IExecuteFunctions,
): string {
	const instanceId = credentialsInstanceId;
	if (instanceId === '') {
		throw new NodeOperationError(
			ctx.getNode(),
			'No device ID set. Add a Default Device ID to the Whats360 credential, or set Device ID on this operation.',
			{ itemIndex },
		);
	}
	return instanceId;
}

export class Whats360 implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Whats360',
		name: 'whats360',
		icon: { light: 'file:whats360.svg', dark: 'file:whats360.dark.svg' },
		group: ['output'],
		version: [1],
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Send WhatsApp messages and manage devices with the Whats360 API',
		defaults: {
			name: 'Whats360',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'whats360Api',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Message', value: 'message' },
					{ name: 'Device', value: 'instance' },
				],
				default: 'message',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['message'] } },
				options: [
					{
						name: 'Send Audio',
						value: 'sendAudio',
						action: 'Send an audio file',
						description: 'Send an audio file from a public URL',
					},
					{
						name: 'Send Document',
						value: 'sendDocument',
						action: 'Send a document',
						description: 'Send a document from a public URL',
					},
					{
						name: 'Send Image',
						value: 'sendImage',
						action: 'Send an image',
						description: 'Send an image from a public URL',
					},
					{
						name: 'Send Text',
						value: 'sendText',
						action: 'Send a text message',
						description: 'Send a plain text WhatsApp message',
					},
					{
						name: 'Send Universal',
						value: 'sendUniversal',
						action: 'Call any API endpoint',
						description: 'Call any Whats360 API endpoint with your own parameters',
					},
					{
						name: 'Send Video',
						value: 'sendVideo',
						action: 'Send a video',
						description: 'Send a video from a public URL',
					},
				],
				default: 'sendText',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['instance'] } },
				options: [
					{
						name: 'Connect',
						value: 'connect',
						action: 'Start a device',
						description: 'Start a device and generate its QR code',
					},
					{
						name: 'Create',
						value: 'create',
						action: 'Create a device',
						description: 'Create a new device on the account',
					},
					{
						name: 'Delete',
						value: 'delete',
						action: 'Delete a device',
						description: 'Delete a device from the account',
					},
					{
						name: 'Disconnect',
						value: 'disconnect',
						action: 'Stop a device',
						description: 'Stop a connected device',
					},
					{
						name: 'Get Many',
						value: 'getMany',
						action: 'Get many devices',
						description: 'List the WhatsApp devices on the account',
					},
					{
						name: 'Get QR',
						value: 'getQr',
						action: 'Get the QR code',
						description: 'Read the QR code of a device as JSON',
					},
					{
						name: 'Get Status',
						value: 'getStatus',
						action: 'Get device status',
						description: 'Read the connection status of a device',
					},
				],
				default: 'getMany',
			},
			{
				displayName: 'Chat ID',
				name: 'jid',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. 201234567890@s.whatsapp.net',
				description: 'WhatsApp chat ID of the recipient',
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['sendText', 'sendImage', 'sendVideo', 'sendAudio', 'sendDocument'],
					},
				},
			},
			{
				displayName: 'Message',
				name: 'message',
				type: 'string',
				typeOptions: { rows: 4 },
				default: '',
				required: true,
				description: 'Text to send',
				displayOptions: {
					show: { resource: ['message'], operation: ['sendText'] },
				},
			},
			{
				displayName: 'Image URL',
				name: 'imageUrl',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. https://example.com/image.png',
				description: 'Direct, publicly reachable image link',
				displayOptions: {
					show: { resource: ['message'], operation: ['sendImage'] },
				},
			},
			{
				displayName: 'Video URL',
				name: 'videoUrl',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. https://example.com/video.mp4',
				description: 'Direct, publicly reachable video link',
				displayOptions: {
					show: { resource: ['message'], operation: ['sendVideo'] },
				},
			},
			{
				displayName: 'Audio URL',
				name: 'audioUrl',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. https://example.com/audio.mp3',
				description: 'Direct, publicly reachable audio link',
				displayOptions: {
					show: { resource: ['message'], operation: ['sendAudio'] },
				},
			},
			{
				displayName: 'Document URL',
				name: 'documentUrl',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. https://example.com/invoice.pdf',
				description: 'Direct, publicly reachable document link',
				displayOptions: {
					show: { resource: ['message'], operation: ['sendDocument'] },
				},
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['sendImage', 'sendVideo', 'sendDocument'],
					},
				},
				options: [
					{
						displayName: 'Caption',
						name: 'caption',
						type: 'string',
						default: '',
						description: 'Caption shown with the media',
					},
				],
			},
			{
				displayName: 'Endpoint',
				name: 'endpoint',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. /send-text',
				description: 'API path after /api/v1, for example /send-text or /instances/status',
				displayOptions: {
					show: { resource: ['message'], operation: ['sendUniversal'] },
				},
			},
			{
				displayName: 'Method',
				name: 'method',
				type: 'options',
				options: [
					{ name: 'GET', value: 'GET' },
					{ name: 'POST', value: 'POST' },
				],
				default: 'GET',
				required: true,
				displayOptions: {
					show: { resource: ['message'], operation: ['sendUniversal'] },
				},
			},
			{
				displayName: 'Query Parameters',
				name: 'queryParameters',
				type: 'fixedCollection',
				typeOptions: { multipleValues: true },
				placeholder: 'Add Parameter',
				default: {},
				description: 'Query string parameters sent with the request',
				displayOptions: {
					show: { resource: ['message'], operation: ['sendUniversal'] },
				},
				options: [
					{
						name: 'parameter',
						displayName: 'Parameter',
						values: [
							{
								displayName: 'Name',
								name: 'name',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Value',
								name: 'value',
								type: 'string',
								default: '',
							},
						],
					},
				],
			},
			{
				displayName: 'Body',
				name: 'body',
				type: 'json',
				default: '{}',
				required: true,
				description: 'JSON body sent with a POST request',
				displayOptions: {
					show: { resource: ['message'], operation: ['sendUniversal'], method: ['POST'] },
				},
			},
			{
				displayName: 'Device ID',
				name: 'newInstanceId',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'e.g. my-store-device',
				description: 'Identifier for the new device',
				displayOptions: {
					show: { resource: ['instance'], operation: ['create'] },
				},
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: { resource: ['instance'], operation: ['create'] },
				},
				options: [
					{
						displayName: 'Name',
						name: 'newInstanceName',
						type: 'string',
						default: '',
						placeholder: 'e.g. Store support line',
						description: 'Display name for the new device',
					},
				],
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const credentials = await this.getCredentials('whats360Api');
		const credentialInstanceId =
			typeof credentials.instanceId === 'string' ? credentials.instanceId : '';

		for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
			try {
				const resource = this.getNodeParameter('resource', itemIndex) as string;
				const operation = this.getNodeParameter('operation', itemIndex) as string;
				let response: IDataObject;

				if (resource === 'message') {
					if (operation === 'sendUniversal') {
						const endpoint = this.getNodeParameter('endpoint', itemIndex) as string;
						const method = this.getNodeParameter('method', itemIndex) as IHttpRequestMethods;
						const queryParameters = this.getNodeParameter('queryParameters', itemIndex, {}) as {
							parameter?: Array<{ name: string; value: string }>;
						};
						const qs: IDataObject = {};
						for (const entry of queryParameters.parameter ?? []) {
							if (entry.name !== '') {
								qs[entry.name] = entry.value;
							}
						}
						let body: IDataObject | undefined;
						if (method === 'POST') {
							body = this.getNodeParameter('body', itemIndex, {}) as IDataObject;
						}
						const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
						response = await whats360Request.call(this, path, qs, method, body, itemIndex);
					} else {
						const instanceId = readInstanceId(credentialInstanceId, itemIndex, this);
						const jid = this.getNodeParameter('jid', itemIndex) as string;
						const qs: IDataObject = { instance_id: instanceId, jid };

						if (operation === 'sendText') {
							qs.msg = this.getNodeParameter('message', itemIndex) as string;
							response = await whats360Request.call(
								this,
								'/send-text',
								qs,
								'GET',
								undefined,
								itemIndex,
							);
						} else {
							const additionalFields = this.getNodeParameter(
							'additionalFields',
							itemIndex,
							{},
						) as IDataObject;
						const caption =
							typeof additionalFields.caption === 'string' ? additionalFields.caption : '';
							if (caption !== '') {
								qs.caption = caption;
							}

							if (operation === 'sendImage') {
								qs.imageurl = this.getNodeParameter('imageUrl', itemIndex) as string;
								response = await whats360Request.call(
									this,
									'/send-image',
									qs,
									'GET',
									undefined,
									itemIndex,
								);
							} else if (operation === 'sendVideo') {
								qs.videourl = this.getNodeParameter('videoUrl', itemIndex) as string;
								response = await whats360Request.call(
									this,
									'/send-video',
									qs,
									'GET',
									undefined,
									itemIndex,
								);
							} else if (operation === 'sendAudio') {
								qs.audiourl = this.getNodeParameter('audioUrl', itemIndex) as string;
								response = await whats360Request.call(
									this,
									'/send-audio',
									qs,
									'GET',
									undefined,
									itemIndex,
								);
							} else if (operation === 'sendDocument') {
								qs.docurl = this.getNodeParameter('documentUrl', itemIndex) as string;
								response = await whats360Request.call(
									this,
									'/send-doc',
									qs,
									'GET',
									undefined,
									itemIndex,
								);
							} else {
								throw new NodeOperationError(
									this.getNode(),
									`Unknown message operation: ${operation}`,
									{ itemIndex },
								);
							}
						}
					}
				} else if (operation === 'getMany') {
					response = await whats360Request.call(this, '/instances', {}, 'GET', undefined, itemIndex);
				} else if (operation === 'create') {
					const qs: IDataObject = {
						id: this.getNodeParameter('newInstanceId', itemIndex) as string,
					};
					const createFields = this.getNodeParameter(
						'additionalFields',
						itemIndex,
						{},
					) as IDataObject;
					const name =
						typeof createFields.newInstanceName === 'string' ? createFields.newInstanceName : '';
					if (name !== '') {
						qs.name = name;
					}
					response = await whats360Request.call(
						this,
						'/instances/create',
						qs,
						'GET',
						undefined,
						itemIndex,
					);
				} else {
					const instanceId = readInstanceId(credentialInstanceId, itemIndex, this);
					if (operation === 'getStatus') {
						response = await whats360Request.call(
							this,
							'/instances/status',
							{ instance_id: instanceId },
							'GET',
							undefined,
							itemIndex,
						);
					} else if (operation === 'connect') {
						response = await whats360Request.call(
							this,
							'/instances/connect',
							{ instance_id: instanceId },
							'GET',
							undefined,
							itemIndex,
						);
					} else if (operation === 'disconnect') {
						response = await whats360Request.call(
							this,
							'/instances/disconnect',
							{ instance_id: instanceId },
							'GET',
							undefined,
							itemIndex,
						);
					} else if (operation === 'getQr') {
						response = await whats360Request.call(
							this,
							'/instances/qr',
							{ instance_id: instanceId },
							'GET',
							undefined,
							itemIndex,
						);
					} else if (operation === 'delete') {
						const apiResponse = await whats360Request.call(
							this,
							'/instances/delete',
							{ instance_id: instanceId },
							'GET',
							undefined,
							itemIndex,
						);
						response = { deleted: true, instanceId, response: apiResponse };
					} else {
						throw new NodeOperationError(
							this.getNode(),
							`Unknown device operation: ${operation}`,
							{ itemIndex },
						);
					}
				}

				const payload =
					response.response !== undefined && typeof response.response === 'object'
						? (response.response as IDataObject)
						: response;
				returnData.push({
					json: { ...payload, success: response.success ?? true },
					pairedItem: { item: itemIndex },
				});
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: (error as Error).message },
						pairedItem: { item: itemIndex },
					});
					continue;
				}
				throw new NodeOperationError(this.getNode(), error as Error, { itemIndex });
			}
		}

		return [returnData];
	}
}
