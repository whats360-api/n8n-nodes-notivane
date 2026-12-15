import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class NotivaneApi implements ICredentialType {
	name = 'notivaneApi';

	displayName = 'Notivane API';

	icon: Icon = { light: 'file:../icons/notivane.svg', dark: 'file:../icons/notivane.dark.svg' };

	documentationUrl = 'https://github.com/whats360-api/n8n-nodes-notivane#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'API token from the Notivane dashboard. Open the developer area and select Set Token to copy it.',
		},
		{
			displayName: 'Default Device ID',
			name: 'instanceId',
			type: 'string',
			default: '',
			description:
				'Device ID (instance_id) used when a node operation does not set one. Find it on the Devices page of the Notivane dashboard.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			qs: {
				token: '={{$credentials.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://whats360.live/api/v1',
			url: '/instances',
			method: 'GET',
		},
	};
}
