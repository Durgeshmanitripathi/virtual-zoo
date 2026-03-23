const AWS = require('aws-sdk');
const s3 = new AWS.S3({ region: process.env.AWS_REGION });

exports.uploadBuffer = ({ bucket, key, buffer, contentType }) =>{
  return s3.upload({ Bucket: bucket, Key: key, Body: buffer, ContentType: contentType, ACL: 'public-read' }).promise();
}
