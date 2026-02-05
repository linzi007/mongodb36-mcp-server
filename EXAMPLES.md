# Example Configuration for Claude Desktop

## Quick Start with npx (Recommended)

The easiest way to use this MCP server is with `npx`:

### Option 1: From npm (after publishing)

```json
{
  "mcpServers": {
    "mongodb": {
      "command": "npx",
      "args": ["-y", "mongodb36-mcp-server"],
      "env": {
        "MONGODB_CONNECTION_STRING": "mongodb://localhost:27017",
        "MONGODB_DB_NAME": "myDatabase"
      }
    }
  }
}
```

### Option 2: Directly from GitHub

```json
{
  "mcpServers": {
    "mongodb": {
      "command": "npx",
      "args": ["-y", "github:linzi007/mongodb36-mcp-server"],
      "env": {
        "MONGODB_CONNECTION_STRING": "mongodb://localhost:27017",
        "MONGODB_DB_NAME": "myDatabase"
      }
    }
  }
}
```

**Benefits of using npx:**
- ✅ No installation required
- ✅ Always uses the latest version
- ✅ Works across different machines
- ✅ Simpler configuration

---

## macOS Configuration

Edit: `~/Library/Application Support/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "mongodb": {
      "command": "node",
      "args": ["/absolute/path/to/mongodb36-mcp-server/index.js"],
      "env": {
        "MONGODB_CONNECTION_STRING": "mongodb://localhost:27017",
        "MONGODB_DB_NAME": "myDatabase"
      }
    }
  }
}
```

## Windows Configuration

Edit: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "mongodb": {
      "command": "node",
      "args": ["C:\\path\\to\\mongodb36-mcp-server\\index.js"],
      "env": {
        "MONGODB_CONNECTION_STRING": "mongodb://localhost:27017",
        "MONGODB_DB_NAME": "myDatabase"
      }
    }
  }
}
```

## Connection String Examples

### Local MongoDB (no authentication)
```
mongodb://localhost:27017
```

### Local MongoDB with authentication
```
mongodb://username:password@localhost:27017
```

### MongoDB Atlas
```
mongodb+srv://username:password@cluster0.example.mongodb.net
```

### MongoDB with SSL
```
mongodb://host:port?ssl=true
```

### MongoDB Replica Set
```
mongodb://host1:port1,host2:port2,host3:port3/?replicaSet=myReplicaSet
```

## Environment-Specific Configurations

### Development
```json
{
  "mcpServers": {
    "mongodb-dev": {
      "command": "node",
      "args": ["/path/to/mongodb36-mcp-server/index.js"],
      "env": {
        "MONGODB_CONNECTION_STRING": "mongodb://localhost:27017",
        "MONGODB_DB_NAME": "dev_database"
      }
    }
  }
}
```

### Production (Read-Only)
```json
{
  "mcpServers": {
    "mongodb-prod": {
      "command": "node",
      "args": ["/path/to/mongodb36-mcp-server/index.js"],
      "env": {
        "MONGODB_CONNECTION_STRING": "mongodb://readonly_user:password@prod-server:27017",
        "MONGODB_DB_NAME": "prod_database"
      }
    }
  }
}
```

## Multiple Database Configuration

You can configure multiple MongoDB servers for different databases:

```json
{
  "mcpServers": {
    "mongodb-users": {
      "command": "node",
      "args": ["/path/to/mongodb36-mcp-server/index.js"],
      "env": {
        "MONGODB_CONNECTION_STRING": "mongodb://localhost:27017",
        "MONGODB_DB_NAME": "users_db"
      }
    },
    "mongodb-analytics": {
      "command": "node",
      "args": ["/path/to/mongodb36-mcp-server/index.js"],
      "env": {
        "MONGODB_CONNECTION_STRING": "mongodb://localhost:27017",
        "MONGODB_DB_NAME": "analytics_db"
      }
    }
  }
}
```

## Testing the Configuration

After configuring Claude Desktop:

1. Restart Claude Desktop
2. Start a new conversation
3. Try these example queries:
   - "List all collections in the database"
   - "Show me 5 documents from the users collection"
   - "Count documents in the orders collection"

## Troubleshooting

If the server doesn't work:

1. Check the Claude Desktop logs:
   - macOS: `~/Library/Logs/Claude/mcp*.log`
   - Windows: `%APPDATA%\Claude\logs\mcp*.log`

2. Verify environment variables are set correctly
3. Test MongoDB connection manually: `mongo "your-connection-string"`
4. Ensure Node.js is in your PATH: `node --version`
5. Check file permissions on index.js: `chmod +x index.js`
