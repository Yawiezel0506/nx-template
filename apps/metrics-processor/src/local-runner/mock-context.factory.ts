import { Context } from 'aws-lambda';

export const createMockContext = (): Context => {
  return {
    callbackWaitsForEmptyEventLoop: false,
    functionName: 'metrics-processor-local',
    functionVersion: '$LATEST',
    invokedFunctionArn:
      'arn:aws:lambda:us-east-1:123456789012:function:metrics-processor-local',
    memoryLimitInMB: '256',
    awsRequestId: `local-${Date.now()}`,
    logGroupName: '/aws/lambda/metrics-processor-local',
    logStreamName: `2024/01/01/[$LATEST]${Date.now()}`,
    getRemainingTimeInMillis: () => 30000,
    done: () => void 0,
    fail: () => void 0,
    succeed: () => void 0,
  };
};
