#!/usr/bin/env node

/**
 * MongoDB 3.6+ MCP Server
 * A Model Context Protocol server for MongoDB 3.6 and above
 *
 * @see https://github.com/modelcontextprotocol/specification
 */

const { MongoClient } = require('mongodb');
const { Server } = require('@modelcontextprotocol/sdk/server/index.js');
const { StdioServerTransport } = require('@modelcontextprotocol/sdk/server/stdio.js');
const {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} = require('@modelcontextprotocol/sdk/types.js');

// Configuration from environment variables
const CONNECTION_STRING = process.env.MONGODB_CONNECTION_STRING;
const DB_NAME = process.env.MONGODB_DB_NAME;

// Validate required environment variables
if (!CONNECTION_STRING) {
  console.error('❌ Error: MONGODB_CONNECTION_STRING environment variable is required');
  console.error('Example: export MONGODB_CONNECTION_STRING="mongodb://localhost:27017"');
  process.exit(1);
}

if (!DB_NAME) {
  console.error('❌ Error: MONGODB_DB_NAME environment variable is required');
  console.error('Example: export MONGODB_DB_NAME="myDatabase"');
  process.exit(1);
}

let client = null;
let db = null;

// Create MCP server instance
const server = new Server(
  {
    name: 'mongodb-3.6-mcp',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

/**
 * Connect to MongoDB
 */
async function connect() {
  if (client) return;

  try {
    client = new MongoClient(CONNECTION_STRING, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    await client.connect();
    db = client.db(DB_NAME);
    console.error('✅ Connected to MongoDB 3.6');
    console.error(`📦 Database: ${DB_NAME}`);
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB:', error.message);
    throw error;
  }
}

/**
 * Register available tools
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'list_collections',
        description: 'List all collections in the database',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
      {
        name: 'find',
        description: 'Find documents in a collection',
        inputSchema: {
          type: 'object',
          properties: {
            collection: {
              type: 'string',
              description: 'Collection name',
            },
            filter: {
              type: 'object',
              description: 'Query filter (MongoDB query syntax)',
            },
            limit: {
              type: 'number',
              description: 'Maximum number of documents to return',
              default: 10,
            },
          },
          required: ['collection'],
        },
      },
      {
        name: 'find_one',
        description: 'Find a single document in a collection',
        inputSchema: {
          type: 'object',
          properties: {
            collection: {
              type: 'string',
              description: 'Collection name',
            },
            filter: {
              type: 'object',
              description: 'Query filter (MongoDB query syntax)',
            },
          },
          required: ['collection'],
        },
      },
      {
        name: 'count',
        description: 'Count documents in a collection',
        inputSchema: {
          type: 'object',
          properties: {
            collection: {
              type: 'string',
              description: 'Collection name',
            },
            filter: {
              type: 'object',
              description: 'Query filter (MongoDB query syntax)',
            },
          },
          required: ['collection'],
        },
      },
      {
        name: 'aggregate',
        description: 'Run an aggregation pipeline',
        inputSchema: {
          type: 'object',
          properties: {
            collection: {
              type: 'string',
              description: 'Collection name',
            },
            pipeline: {
              type: 'array',
              description: 'Aggregation pipeline stages',
            },
          },
          required: ['collection', 'pipeline'],
        },
      },
    ],
  };
});

/**
 * Handle tool execution requests
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  await connect();

  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case 'list_collections': {
        const collections = await db.listCollections().toArray();
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(collections.map(c => c.name), null, 2),
            },
          ],
        };
      }

      case 'find': {
        const { collection, filter = {}, limit = 10 } = args;
        const docs = await db.collection(collection)
          .find(filter)
          .limit(limit)
          .toArray();

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(docs, null, 2),
            },
          ],
        };
      }

      case 'find_one': {
        const { collection, filter = {} } = args;
        const doc = await db.collection(collection).findOne(filter);

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(doc, null, 2),
            },
          ],
        };
      }

      case 'count': {
        const { collection, filter = {} } = args;
        const count = await db.collection(collection).countDocuments(filter);

        return {
          content: [
            {
              type: 'text',
              text: `Count: ${count}`,
            },
          ],
        };
      }

      case 'aggregate': {
        const { collection, pipeline } = args;
        const docs = await db.collection(collection)
          .aggregate(pipeline)
          .toArray();

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(docs, null, 2),
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
});

/**
 * Start the MCP server
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('🚀 MongoDB 3.6 MCP Server running on stdio');
}

/**
 * Graceful shutdown handlers
 */
process.on('SIGINT', async () => {
  console.error('\n⏹️  Shutting down...');
  if (client) {
    await client.close();
  }
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.error('\n⏹️  Shutting down...');
  if (client) {
    await client.close();
  }
  process.exit(0);
});

// Run the server
main().catch((error) => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
