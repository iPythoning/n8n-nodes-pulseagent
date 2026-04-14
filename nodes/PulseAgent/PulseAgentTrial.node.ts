import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IHttpRequestMethods,
} from 'n8n-workflow';
import { NodeConnectionType } from 'n8n-workflow';

export class PulseAgentTrial implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'PulseAgent Trial',
		name: 'pulseAgentTrial',
		icon: 'file:pulseagent.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Manage PulseAgent trial sessions',
		defaults: {
			name: 'PulseAgent Trial',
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
						name: 'Start Trial',
						value: 'startTrial',
						action: 'Start a trial',
						description: 'Start a new trial session',
					},
					{
						name: 'Get Trial Status',
						value: 'getStatus',
						action: 'Get trial status',
						description: 'Get the status of the current trial',
					},
				],
				default: 'startTrial',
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

			if (operation === 'startTrial') {
				method = 'POST';
				endpoint = '/fly/trial/start';
			} else if (operation === 'getStatus') {
				method = 'GET';
				endpoint = '/fly/trial/status';
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pulseAgentApi',
				{
					method,
					url: `${baseUrl}${endpoint}`,
					body: method === 'POST' ? {} : undefined,
					json: true,
				},
			);

			returnData.push({ json: response as Record<string, unknown> });
		}

		return [returnData];
	}
}
