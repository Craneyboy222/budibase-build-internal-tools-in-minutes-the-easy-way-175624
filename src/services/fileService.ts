import AWS from 'aws-sdk';
import { Request, Response, NextFunction } from 'express';
import multer from 'multer';

const s3 = new AWS.S3();

export class FileService {
  async uploadFile(req: Request, res: Response, next: NextFunction) {
    const upload = multer({ storage: multer.memoryStorage() }).single('file');

    upload(req, res, async (err) => {
      if (err) {
        console.error('Error uploading file:', err);
        return res.status(500).json({ message: 'Internal server error' });
      }

      const params = {
        Bucket: process.env.AWS_BUCKET_NAME!,
        Key: req.file.originalname,
        Body: req.file.buffer
      };

      try {
        await s3.upload(params).promise();
        res.json({ message: 'File uploaded successfully' });
      } catch (error) {
        console.error('Error uploading to S3:', error);
        res.status(500).json({ message: 'Internal server error' });
      }
    });
  }
}
