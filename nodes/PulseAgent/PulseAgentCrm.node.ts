import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IHttpRequestMethods,
} from 'n8n-workflow';
import { NodeConnectionType } from 'n8n-workflow';

export class PulseAgentCrm implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'PulseAgent CRM',
		name: 'pulseAgentCrm',
		icon: 'file:pulseagent.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Manage PulseAgent CRM contacts',
		defaults: {
			name: 'PulseAgent CRM',
		},
		inputs: [NodeConnectionType.Main],
		outputs: [NodeConnectionType.Main],
		credentials: [
			{
				name: 'pulseAgentApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'List Contacts',
						value: 'listContacts',
						action: 'List all contacts',
						description: 'Get a list of all CRM contacts',
					},
					{
						name: 'Create Contact',
						value: 'createContact',
						action: 'Create a contact',
						description: 'Create a new CRM contact',
					},
					{
						name: 'Update Contact',
						value: 'updateContact',
						action: 'Update a contact',
						description: 'Update an existing CRM contact',
					},
				],
				default: 'listContacts',
			},
			{
				displayName: 'Contact ID',
				name: 'contactId',
				type: 'string',
				default: '',
				required: true,
				displayOptions: {
					show: {
						operation: ['updateContact'],
					},
				},
				description: 'The ID of the contact to update',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						operation: ['createContact', 'updateContact'],
					},
				},
				description: 'Contact name',
			},
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				default: '',
				placeholder: 'contact@example.com',
				displayOptions: {
					show: {
						operation: ['createContact', 'updateContact'],
					},
				},
				description: 'Contact email address',
			},
			{
				displayName: 'Phone',
				name: 'phone',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						operation: ['createContact', 'updateContact'],
					},
				},
				description: 'Contact phone number',
			},
			{
				displayName: 'Company',
				name: 'company',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						operation: ['createContact', 'updateContact'],
					},
				},
				description: 'Contact company name',
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['createContact', 'updateContact'],
					},
				},
				options: [
					{
						displayName: 'Title',
						name: 'title',
						type: 'string',
						default: '',
						description: 'Job title',
					},
					{
						displayName: 'Notes',
						name: 'notes',
						type: 'string',
						default: '',
						typeOptions: { rows: 3 },
						description: 'Additional notes',
					},
					{
						displayName: 'Tags',
						name: 'tags',
						type: 'string',
						default: '',
						description: 'Comma-separated tags',
					},
				],
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const credentials = await this.getCredentials('pulseAgentApi');
		const baseUrl = credentials.baseUrl as string;

		for (let i = 0; i < items.length; i++) {
			const operation = this.getNodeParameter('operation', i) as string;
			let method: IHttpRequestMethods = 'GET';
			let endpoint = '';
			let body: Record<string, unknown> = {};

			if (operation === 'listContacts') {
				method = 'GET';
				endpoint = '/crm/contacts';
			} else if (operation === 'createContact') {
				method = 'POST';
				endpoint = '/crm/contacts';
				body = buildContactBody(this, i);
			} else if (operation === 'updateContact') {
				const contactId = this.getNodeParameter('contactId', i) as string;
				method = 'PUT';
				endpoint = `/crm/contacts/${contactId}`;
				body = buildContactBody(this, i);
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pulseAgentApi',
				{
					method,
					url: `${baseUrl}${endpoint}`,
					body: method !== 'GET' ? body : undefined,
					json: true,
				},
			);

			returnData.push({ json: response as Record<string, unknown> });
		}

		return [returnData];
	}
}

function buildContactBody(
	ctx: IExecuteFunctions,
	index: number,
): Record<string, unknown> {
	const body: Record<string, unknown> = {};

	const name = ctx.getNodeParameter('name', index, '') as string;
	const email = ctx.getNodeParameter('email', index, '') as string;
	const phone = ctx.getNodeParameter('phone', index, '') as string;
	const company = ctx.getNodeParameter('company', index, '') as string;
	const additionalFields = ctx.getNodeParameter(
		'additionalFields',
		index,
		{},
	) as Record<string, unknown>;

	if (name) body.name = name;
	if (email) body.email = email;
	if (phone) body.phone = phone;
	if (company) body.company = company;

	if (additionalFields.title) body.title = additionalFields.title;
	if (additionalFields.notes) body.notes = additionalFields.notes;
	if (additionalFields.tags) {
		body.tags = (additionalFields.tags as string)
			.split(',')
			.map((t) => t.trim());
	}

	return body;
}
