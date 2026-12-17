/**
 * @fileoverview Proxy agent used by the legacy SDK's request layer
 */

import * as http from 'http';
import * as https from 'https';
import { Agent as BaseAgent, AgentConnectOpts } from 'agent-base';
import { HttpProxyAgent } from 'http-proxy-agent';
import { HttpsProxyAgent } from 'https-proxy-agent';
import { SocksProxyAgent } from 'socks-proxy-agent';
import { getProxyForUrl as getProxyForUrlFromEnv } from 'proxy-from-env';

type ProxyAgentOptions = any /* FIXME */;

const SOCKS_PROXY_PROTOCOLS = [
  'socks',
  'socks4',
  'socks4a',
  'socks5',
  'socks5h',
];

function createProxyAgentForUrl(
  proxyUrl: string,
  secureEndpoint: boolean,
  options?: ProxyAgentOptions
): http.Agent {
  const protocol = new URL(proxyUrl).protocol.replace(':', '');
  if (protocol === 'http' || protocol === 'https') {
    return secureEndpoint
      ? new HttpsProxyAgent(proxyUrl, options)
      : new HttpProxyAgent(proxyUrl, options);
  }
  if (SOCKS_PROXY_PROTOCOLS.includes(protocol)) {
    return new SocksProxyAgent(proxyUrl, options);
  }
  throw new Error(`Unsupported protocol for proxy URL: ${proxyUrl}`);
}

/**
 * Agent that sends each request directly or through the proxy returned by
 * `getProxyForUrl` (proxy environment variables by default), which may be
 * sync or async. PAC proxies are not supported.
 */
export class ProxyAgent extends BaseAgent {
  private readonly agentOptions?: ProxyAgentOptions;
  private readonly httpAgent: http.Agent;
  private readonly httpsAgent: https.Agent;
  private readonly getProxyForUrl: (
    url: string,
    req: http.ClientRequest
  ) => string | Promise<string>;
  private readonly proxyAgents = new Map<string, http.Agent>();

  constructor(options?: ProxyAgentOptions) {
    super(options);
    this.agentOptions = options;
    this.httpAgent = options?.httpAgent || new http.Agent(options);
    this.httpsAgent = options?.httpsAgent || new https.Agent(options);
    this.getProxyForUrl = options?.getProxyForUrl || getProxyForUrlFromEnv;
  }

  async connect(
    req: http.ClientRequest,
    options: AgentConnectOpts
  ): Promise<http.Agent> {
    const { secureEndpoint } = options;
    const protocol = secureEndpoint ? 'https:' : 'http:';
    const url = new URL(req.path, `${protocol}//${req.getHeader('host')}`).href;
    // Custom resolvers passed via agent options may be async.
    const proxyUrl = await this.getProxyForUrl(url, req);
    if (!proxyUrl) {
      return secureEndpoint ? this.httpsAgent : this.httpAgent;
    }

    const cacheKey = `${protocol}+${proxyUrl}`;
    let agent = this.proxyAgents.get(cacheKey);
    if (!agent) {
      agent = createProxyAgentForUrl(
        proxyUrl,
        secureEndpoint,
        this.agentOptions
      );
      this.proxyAgents.set(cacheKey, agent);
    }
    return agent;
  }

  destroy(): void {
    for (const agent of this.proxyAgents.values()) {
      agent.destroy();
    }
    super.destroy();
  }
}
