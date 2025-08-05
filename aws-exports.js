window.awsConfig = {
  Auth: {
    // AWS region where your Cognito is hosted
    region: "us-east-1",

    // Cognito User Pool ID (e.g., us-east-1_abc123XYZ)
    userPoolId: "us-east-1_dbjARQa2n",

    // Cognito App Client ID (no secret)
    userPoolWebClientId: "1iesq6qjbqc21c07gltikf1r6v",

    // Cognito Identity Pool ID (for IAM access to S3/DynamoDB)
    identityPoolId: "	us-east-1:1cdc89b2-4edc-4dec-9273-0c03a009de6e"
  },

  Storage: {
    // AWS region of the S3 bucket
    region: "us-east-1",

    // Name of your S3 bucket where face images are uploaded
    bucket: "attendance-images-f13",

    // Access level (private for user-specific uploads)
    level: "private"
  },

  API: {
    endpoints: [
      {
        // API name to reference in JS code
        name: "AttendanceAPI",

        // Full endpoint URL of your API Gateway
        endpoint: "https://dcmw5s1tph.execute-api.us-east-1.amazonaws.com",

        // AWS region
        region: "us-east-1"
      }
    ]
  }
};
