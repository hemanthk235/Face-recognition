// This file should be in the same folder as index.html
window.awsConfig = {
  Auth: {
    region: "us-east-1",
    userPoolId: "us-east-1_dbjARQa2n",
    userPoolWebClientId: "1iesq6qjbqc21c07gltikf1r6v",
    identityPoolId: "us-east-1:1cdc89b2-4edc-4dec-9273-0c03a009de6e"
  },
  Storage: {
    region: "us-east-1",
    bucket: "attendance-images-f13",
    level: "private"
  },
  API: {
    endpoints: [
      {
        name: "AttendanceAPI",
        endpoint: "https://dcmw5s1tph.execute-api.us-east-1.amazonaws.com",
        region: "us-east-1"
      }
    ]
  }
};
