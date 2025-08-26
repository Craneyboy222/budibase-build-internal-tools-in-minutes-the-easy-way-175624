import { S3 } from 'aws-sdk';

const s3 = new S3();

export async function uploadFile(bucket: string, key: string, body: Buffer | Uint8Array | Blob | string): Promise<void> {
  const params = {
    Bucket: bucket,
    Key: key,
    Body: body
  };
  await s3.upload(params).promise();
}

export async function downloadFile(bucket: string, key: string): Promise<S3.GetObjectOutput> {
  const params = {
    Bucket: bucket,
    Key: key
  };
  return s3.getObject(params).promise();
}

export async function deleteFile(bucket: string, key: string): Promise<void> {
  const params = {
    Bucket: bucket,
    Key: key
  };
  await s3.deleteObject(params).promise();
}
