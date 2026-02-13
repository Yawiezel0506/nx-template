import { Agent } from 'http';

import { HttpModuleOptions, HttpModuleOptionsFactory } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

import { HttpsAgent } from 'agentkeepalive';
import * as tunnel from 'tunnel';

import { getEnvVariable } from '@commerce/tools';

const HTTPS_AGENT_OPTIONS = {
  keepAlive: true,
  maxSockets: 100,
  maxFreeSockets: 10,
  timeout: 60000,
  freeSocketTimeout: 60000,
} as const;

const createAgent = (rejectUnauthorized: boolean): HttpsAgent =>
  new HttpsAgent({ ...HTTPS_AGENT_OPTIONS, rejectUnauthorized });

@Injectable()
export class HttpConfigService implements HttpModuleOptionsFactory {
  createHttpOptions(): HttpModuleOptions {
    const env = getEnvVariable('ENV');
    let agent: Agent | HttpsAgent;

    if (env === 'local') {
      agent = tunnel.httpsOverHttp({
        proxy: { host: 'genproxy.corp.amdocs.com', port: 8080 },
        rejectUnauthorized: false,
      });
    } else if (env === 'dev') {
      agent = createAgent(true);
    } else {
      agent = createAgent(false);
    }

    return { proxy: false, httpsAgent: agent };
  }
}

@Injectable()
export class FullyInternalHttpConfigService implements HttpModuleOptionsFactory {
  createHttpOptions(): HttpModuleOptions {
    const env = getEnvVariable('ENV');
    let agent: Agent | HttpsAgent;

    if (env === 'local') {
      agent = tunnel.httpsOverHttp({
        proxy: { host: 'genproxy.corp.amdocs.com', port: 8080 },
        rejectUnauthorized: false,
      });
    } else {
      agent = createAgent(false);
    }

    return { proxy: false, httpsAgent: agent };
  }
}
