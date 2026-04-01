import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
  name: 'jules-manager-server',
  version: '1.1.0',
});

const API_BASE = 'https://jules.googleapis.com/v1alpha';
const API_KEY = process.env.JULES_API_KEY;

const fetchJules = async (path, options = {}) => {
  if (!API_KEY) {
    throw new Error(
      'JULES_API_KEY is not set. Please set the "Jules API Key" in the extension settings or as an environment variable. ' +
      'You can generate a key at https://jules.google.com/settings#api'
    );
  }
  const url = `${API_BASE}/${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'x-goog-api-key': API_KEY,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Jules API error (${response.status}): ${errorText}`);
  }
  return response.json();
};

// 1. List Sessions
server.registerTool(
  'jm_list_sessions',
  {
    description: 'Lists recent Jules sessions to check their status.',
    inputSchema: z.object({
      pageSize: z.number().optional().default(20),
    }).shape,
  },
  async ({ pageSize }) => {
    const data = await fetchJules(`sessions?pageSize=${pageSize}`);
    return {
      content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
    };
  }
);

// 2. Get Session Details (Check state and outputs for PRs)
server.registerTool(
  'jm_get_session',
  {
    description: 'Gets detailed information about a specific Jules session, including outputs (like PR URLs).',
    inputSchema: z.object({
      sessionId: z.string().describe('The ID of the session (e.g., 123456)'),
    }).shape,
  },
  async ({ sessionId }) => {
    const data = await fetchJules(`sessions/${sessionId}`);
    return {
      content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
    };
  }
);

// 3. Get Session Activities (Chat History)
server.registerTool(
  'jm_get_activities',
  {
    description: 'Retrieves the chat history and activity log for a session to understand why it is blocked.',
    inputSchema: z.object({
      sessionId: z.string().describe('The ID of the session'),
      pageSize: z.number().optional().default(10),
    }).shape,
  },
  async ({ sessionId, pageSize }) => {
    const data = await fetchJules(`sessions/${sessionId}/activities?pageSize=${pageSize}`);
    return {
      content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
    };
  }
);

// 4. Send Message (Unblock or Direct Agent)
server.registerTool(
  'jm_send_message',
  {
    description: 'Sends a message to a Jules agent to unblock it, provide feedback, or request a Pull Request.',
    inputSchema: z.object({
      sessionId: z.string().describe('The ID of the session'),
      message: z.string().describe('The message to send to the agent'),
    }).shape,
  },
  async ({ sessionId, message }) => {
    const data = await fetchJules(`sessions/${sessionId}:sendMessage`, {
      method: 'POST',
      body: JSON.stringify({ prompt: message }), // The API uses 'prompt' field for sendMessage
    });
    return {
      content: [{ type: 'text', text: 'Message sent successfully.' }],
    };
  }
);

// 5. Approve Plan
server.registerTool(
  'jm_approve_plan',
  {
    description: 'Approves the current plan for a Jules session so it can begin implementation.',
    inputSchema: z.object({
      sessionId: z.string().describe('The ID of the session'),
    }).shape,
  },
  async ({ sessionId }) => {
    const data = await fetchJules(`sessions/${sessionId}:approvePlan`, {
      method: 'POST',
    });
    return {
      content: [{ type: 'text', text: 'Plan approved successfully.' }],
    };
  }
);

// 6. Ensure Pull Request (Convenience tool)
server.registerTool(
  'jm_ensure_pr',
  {
    description: 'Checks if a session is COMPLETED and has no PR. If so, it requests the agent to create one.',
    inputSchema: z.object({
      sessionId: z.string().describe('The ID of the session'),
    }).shape,
  },
  async ({ sessionId }) => {
    const session = await fetchJules(`sessions/${sessionId}`);
    const hasPR = session.outputs?.some(output => output.pullRequest);
    
    if (session.state === 'COMPLETED' && !hasPR) {
      await fetchJules(`sessions/${sessionId}:sendMessage`, {
        method: 'POST',
        body: JSON.stringify({ prompt: 'Please create a pull request for these changes.' }),
      });
      return {
        content: [{ type: 'text', text: 'Session is COMPLETED but has no PR. Requested agent to create one.' }],
      };
    } else if (hasPR) {
      return {
        content: [{ type: 'text', text: `Session already has a PR: ${session.outputs.find(o => o.pullRequest).pullRequest.url}` }],
      };
    } else {
      return {
        content: [{ type: 'text', text: `Session is in state ${session.state}. It might not be ready for a PR yet.` }],
      };
    }
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
