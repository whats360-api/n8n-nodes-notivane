import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class Whats360Api implements ICredentialType {
	name = 'whats360Api';

	displayName = 'Whats360 API';

	icon: Icon = { light: 'file:../icons/whats360.svg', dark: 'file:../icons/whats360.dark.svg' };

	documentationUrl = 'https://github.com/whats360-api/n8n-nodes-whats360#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'API token from the Whats360 dashboard. Open the developer area and select Set Token to copy it.',
		},
		{
			displayName: 'Default Device ID',
			name: 'instanceId',
			type: 'string',
			default: '',
			description:
				'Device ID (instance_id) used when a node operation does not set one. Find it on the Devices page of the Whats360 dashboard.',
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
