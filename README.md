# n8n-nodes-pulseagent

<!-- bmc:front -->
<p align="center"><a href="https://buymeacoffee.com/dayongfan"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&amp;emoji=&amp;slug=dayongfan&amp;button_colour=FFDD00&amp;font_colour=000000&amp;font_family=Cookie&amp;outline_colour=000000&amp;coffee_colour=ffffff" alt="Buy me a coffee"></a></p>
<!-- /bmc:front -->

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

<!-- bmc:middle -->
<p align="center"><a href="https://buymeacoffee.com/dayongfan"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&amp;emoji=&amp;slug=dayongfan&amp;button_colour=FFDD00&amp;font_colour=000000&amp;font_family=Cookie&amp;outline_colour=000000&amp;coffee_colour=ffffff" alt="Buy me a coffee"></a></p>
<!-- /bmc:middle -->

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

<!-- bmc:end -->
<p align="center"><a href="https://buymeacoffee.com/dayongfan"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&amp;emoji=&amp;slug=dayongfan&amp;button_colour=FFDD00&amp;font_colour=000000&amp;font_family=Cookie&amp;outline_colour=000000&amp;coffee_colour=ffffff" alt="Buy me a coffee"></a></p>
<!-- /bmc:end -->
