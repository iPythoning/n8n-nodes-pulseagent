import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IHttpRequestMethods,
} from 'n8n-workflow';
import { NodeConnectionType } from 'n8n-workflow';

export class PulseAgentAgent implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'PulseAgent Agent',
		name: 'pulseAgentAgent',
		icon: 'file:pulseagent.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Interact with PulseAgent AI Agents',
		defaults: {
			name: 'PulseAgent Agent',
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
						name: 'List Agents',
						value: 'listAgents',
						action: 'List all agents',
						description: 'Get a list of all agents',
					},
					{
						name: 'Get Agent',
						value: 'getAgent',
						action: 'Get an agent',
						description: 'Get details of a specific agent',
					},
					{
						name: 'Chat With Agent',
						value: 'chat',
						action: 'Chat with an agent',
						description: 'Send a message to an agent and get a response',
					},
				],
				default: 'listAgents',
			},
			{
				displayName: 'Agent ID',
				name: 'agentId',
				type: 'string',
				default: '',
				required: true,
				displayOptions: {
					show: {
						operation: ['getAgent', 'chat'],
					},
				},
				description: 'The ID of the agent',
			},
			{
				displayName: 'Message',
				name: 'message',
				type: 'string',
				default: '',
				required: true,
				typeOptions: {
					rows: 4,
				},
				displayOptions: {
					show: {
						operation: ['chat'],
					},
				},
				description: 'The message to send to the agent',
			},
			{
				displayName: 'Conversation ID',
				name: 'conversationId',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						operation: ['chat'],
					},
				},
				description:
					'Optional conversation ID to continue an existing conversation',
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

			if (operation === 'listAgents') {
				method = 'GET';
				endpoint = '/agents';
			} else if (operation === 'getAgent') {
				const agentId = this.getNodeParameter('agentId', i) as string;
				method = 'GET';
				endpoint = `/agents/${agentId}`;
			} else if (operation === 'chat') {
				const agentId = this.getNodeParameter('agentId', i) as string;
				const message = this.getNodeParameter('message', i) as string;
				const conversationId = this.getNodeParameter(
					'conversationId',
					i,
				) as string;
				method = 'POST';
				endpoint = `/agents/${agentId}/chat`;
				body = { message };
				if (conversationId) {
					body.conversation_id = conversationId;
				}
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pulseAgentApi',
				{
					method,
					url: `${baseUrl}${endpoint}`,
					body: method === 'POST' ? body : undefined,
					json: true,
				},
			);

			returnData.push({ json: response as Record<string, unknown> });
		}

		return [returnData];
	}
}
