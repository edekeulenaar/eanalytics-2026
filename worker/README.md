# Benchmark server

A small Cloudflare Worker for the benchmarking exercise. It keeps the API keys out of the website, runs prompts on the models, translates, and stores group work and published benchmarks.

## Set up (once)

1. Create a free Cloudflare account and install Wrangler: `npm install -g wrangler`, then `wrangler login`.
2. Create the storage: `wrangler kv namespace create BENCH`, and paste the id into `wrangler.toml`.
3. Add each secret yourself (Wrangler asks for the value; nothing is written to a file):
   - `wrangler secret put OPENAI_API_KEY`
   - `wrangler secret put ANTHROPIC_API_KEY`
   - `wrangler secret put GOOGLE_API_KEY`
   - `wrangler secret put MISTRAL_API_KEY`
   - `wrangler secret put DEEPSEEK_API_KEY`
   - `wrangler secret put WORKSHOP_CODE` (a short code you give participants in the room)
4. Deploy: `wrangler deploy`. Put the address it prints into `benchmarking/config.js`.

Never put API keys in this repository or in chat.
