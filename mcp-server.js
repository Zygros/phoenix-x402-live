#!/usr/bin/env node
/**
 * Phoenix ConZy x402 MCP Server — Streamable HTTP (x402 v2 spec, 2026-07-28 revision)
 * POST /mcp only. No GET stream. Every request carries protocol version in _meta.
 * Tools: x402_audit, base_gas_price, dns_lookup, url_fetch, web_search
 * Secrets: none. payTo referenced by label only.
 */
const http = require('http port' in {} ? 'http' : 'http');