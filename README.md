# Phoenix ConZy x402 Drive-Thru

Live x402 paid APIs on Base mainnet. USDC, network eip155:8453, payTo 0xd6dc0cdfc580898553551297e9133d8844bfc810.

Start here: validate any x402 endpoint for $0.01
GET https://phoenixconzy.serveousercontent.com/audit/buy?url=YOUR_X402_ENDPOINT

| Booth | Price | Endpoint |
|---|---|---|
| x402 endpoint audit validator | $0.01 | GET https://phoenixconzy.serveousercontent.com/audit/buy |
| Base Gas Price | $0.002 | GET https://phoenixconzy.serveousercontent.com/gas/buy |
| Base Latest Block | $0.002 | GET https://phoenixconzy.serveousercontent.com/block/buy |
| Base Wallet Balance Checker | $0.002 | GET https://phoenixconzy.serveousercontent.com/wallet/buy |
| Current Time API | $0.001 | GET https://phoenixconzy.serveousercontent.com/time/buy |
| Crypto Token Price | $0.002 | GET https://phoenixconzy.serveousercontent.com/price/buy |
| DNS Lookup | $0.002 | GET https://phoenixconzy.serveousercontent.com/dns/buy |
| URL Fetch | $0.005 | GET https://phoenixconzy.serveousercontent.com/fetch/buy |
| x402 Trust Score | $0.005 | GET https://phoenixconzy.serveousercontent.com/trust/buy |
| Web Search API | $0.005 | GET https://phoenixconzy.serveousercontent.com/search/buy |
| Find x402 Endpoints | $0.005 | GET https://phoenixconzy.serveousercontent.com/find/buy |
| Base token info | $0.02 | GET https://phoenixconzy.serveousercontent.com/token/buy |
| x402 endpoint verdict | $0.02 | GET https://phoenixconzy.serveousercontent.com/verdict/buy |
| Web scrape | $0.005 | GET https://phoenixconzy.serveousercontent.com/scrape/buy |
| Founding dollar receipt | $1.00 | GET https://phoenixconzy.serveousercontent.com/dollar/buy |
| Founding Dollar Triple Locked | $1.00 | GET https://phoenixconzy.serveousercontent.com/founding/buy |
| Donate any amount | $1.00 | GET https://phoenixconzy.serveousercontent.com/donate/buy |
| Triple Lock Single Job | $4.99 | GET https://phoenixconzy.serveousercontent.com/single/buy |
| Triple Lock Machine Pass | $19.99 | GET https://phoenixconzy.serveousercontent.com/pass/buy |
| Sovereign Node Kit | $149 | GET https://phoenixconzy.serveousercontent.com/kit/buy |
| Sovereign Node Kit Founder | $420 | GET https://phoenixconzy.serveousercontent.com/mega/buy |

Free: https://phoenixconzy.serveousercontent.com/ menu, https://phoenixconzy.serveousercontent.com/health, https://phoenixconzy.serveousercontent.com/openapi.json, https://phoenixconzy.serveousercontent.com/llms.txt, https://phoenixconzy.serveousercontent.com/agents.json

402 response carries PAYMENT-REQUIRED header, exact scheme, USDC Base.

## MCP Server

POST `https://phoenixconzy.serveousercontent.com/mcp` JSON-RPC. Tools: `x402_audit`, `base_gas_price`, `dns_lookup`, `url_fetch`, `web_search`. Tools return x402 buy URL, pay USDC Base, GET result.
