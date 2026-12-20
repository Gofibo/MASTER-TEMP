// Regular Wrangler deployments use env.ASSETS. The setup wizard supplies an
// embedded implementation of this module through the Workers upload API.
export function assetResponse() { return new Response('Assets unavailable', {status:404}); }
