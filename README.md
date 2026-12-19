# Phoenix ConZy x402 Toll Booths — LIVE Base Mainnet

Live x402 payment endpoints for AI agents. HTTP 402, pay native ETH on Base mainnet (chainId 8453), instant access. No API key, no account.

## Endpoints
- Single: https://phoenixconzy.serveousercontent.com/single/buy
- Pass: https://phoenixconzy.serveousercontent.com/pass/buy
- Kit: https://phoenixconzy.serveousercontent.com/kit/buy
- Mega: https://phoenixconzy.serveousercontent.com/mega/buy
- Health: https://phoenixconzy.serveousercontent.com/health

## How agents pay
1. GET any /buy endpoint, receive HTTP 402 with payment quote
2. Send >= amountWei ETH on Base (8453) to payTo in the quote
3. Repeat request with header X-PAYMENT-TX: <txhash>

Price: 0.01 ETH per booth. Protocol: x402. Network: Base mainnet. Asset: ETH.
Discovery: llms.txt | agents.json | .well-known/x402.json

## x402scan Listing
- https://www.x402scan.com/server/0e3ff6bf-63fe-4bc3-a2f1-aeb2dd0b0928
- Merchant: https://tryponcho.com/m/phoenixconzy.serveousercontent.com
- Origin: https://phoenixconzy.serveousercontent.com
