# n8n-nodes-pulseagent

[n8n](https://n8n.io/) community node for [PulseAgent](https://pulseagent.io) — an AI-powered digital workforce platform.

## Nodes

| Node | Description |
|------|-------------|
| **PulseAgent Agent** | List agents, get details, chat with agents |
| **PulseAgent CRM** | List, create, and update CRM contacts |
| **PulseAgent Trial** | Start and check trial sessions |

## Installation

### Community Node (Recommended)

1. Open your n8n instance
2. Go to **Settings > Community Nodes**
3. Enter `n8n-nodes-pulseagent`
4. Click **Install**

### Manual Installation

```bash
cd ~/.n8n/nodes
npm install n8n-nodes-pulseagent
```

Then restart n8n.

## Authentication

1. In n8n, create a new **PulseAgent API** credential
2. Enter your PulseAgent **email** and **password**, or provide a **JWT token** directly
3. The default API base URL is `https://pulseagent.io/app/api`

## Node Operations

### Agent

- **List Agents** — `GET /agents`
- **Get Agent** — `GET /agents/{id}`
- **Chat With Agent** — `POST /agents/{id}/chat` (message + optional conversation_id)

### CRM

- **List Contacts** — `GET /crm/contacts`
- **Create Contact** — `POST /crm/contacts` (name, email, phone, company, additional fields)
- **Update Contact** — `PUT /crm/contacts/{id}`

### Trial

- **Start Trial** — `POST /fly/trial/start`
- **Get Trial Status** — `GET /fly/trial/status`

## Development

```bash
npm install
npm run build
```

To test locally, link this package into your n8n custom extensions directory:

```bash
# Build
npm run build

# Link into n8n
cd ~/.n8n/nodes
npm link /path/to/n8n-nodes-pulseagent
```

## License

MIT

## Support

[![Buy me a coffee](https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&emoji=&slug=dayongfan&button_colour=FFDD00&font_colour=000000&font_family=Cookie&outline_colour=000000&coffee_colour=ffffff)](https://buymeacoffee.com/dayongfan)
