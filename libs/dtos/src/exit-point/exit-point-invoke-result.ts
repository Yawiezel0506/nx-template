export class ExitPointInvokeResponse {
  isExitPointDefined: boolean;
  endpointInvokeResult?: CallResult;
}

export class CallResult {
  httpStatus: number;
  message?: string;
  data?: unknown;
}
