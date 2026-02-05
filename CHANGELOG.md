# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-02-05

### Added
- Initial release of MongoDB 3.6+ MCP Server
- Support for MongoDB 3.6 and above
- `list_collections` tool to list all collections
- `find` tool to query documents with filters and limits
- `find_one` tool to find a single document
- `count` tool to count documents with optional filters
- `aggregate` tool to run aggregation pipelines
- Environment-based configuration (no default values)
- Comprehensive README with usage examples
- MIT License
- Contributing guidelines

### Security
- Removed all default connection values
- Mandatory environment variable configuration
- Secure connection string handling
