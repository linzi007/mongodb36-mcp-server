# Contributing to MongoDB 3.6+ MCP Server

Thank you for your interest in contributing to this project! We welcome contributions from the community.

## How to Contribute

### Reporting Bugs

If you find a bug, please open an issue on GitHub with:
- A clear description of the problem
- Steps to reproduce the issue
- Expected vs actual behavior
- Your environment (Node.js version, MongoDB version, OS)

### Suggesting Features

Feature requests are welcome! Please open an issue with:
- A clear description of the feature
- Use cases and benefits
- Any implementation ideas you might have

### Pull Requests

1. Fork the repository
2. Create a new branch for your feature (`git checkout -b feature/my-feature`)
3. Make your changes
4. Test your changes thoroughly
5. Commit your changes (`git commit -m 'Add my feature'`)
6. Push to your branch (`git push origin feature/my-feature`)
7. Open a Pull Request

### Coding Standards

- Use meaningful variable and function names
- Add comments for complex logic
- Follow existing code style
- Keep functions small and focused
- Handle errors appropriately

### Testing

Before submitting a PR:
- Test with MongoDB 3.6 (minimum supported version)
- Test with the latest MongoDB version
- Ensure the server starts without errors
- Test all modified tools/functions

## Development Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/mongodb36-mcp-server.git
cd mongodb36-mcp-server

# Install dependencies
npm install

# Set environment variables
export MONGODB_CONNECTION_STRING="mongodb://localhost:27017"
export MONGODB_DB_NAME="test"

# Run the server
npm start
```

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Assume good intentions

## Questions?

Feel free to open an issue for any questions about contributing!
