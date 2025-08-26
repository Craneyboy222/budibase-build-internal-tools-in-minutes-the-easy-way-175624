import { Queue, Worker } from 'bullmq';

export class QueueService {
  private queue: Queue;

  constructor() {
    this.queue = new Queue('task-queue');
    this.processJobs();
  }

  async addJob(data: any) {
    try {
      await this.queue.add('task', data);
    } catch (error) {
      console.error('Error adding job to queue:', error);
      throw error;
    }
  }

  processJobs() {
    new Worker('task-queue', async job => {
      try {
        // Process job
        console.log(`Processing job ${job.id}`);
      } catch (error) {
        console.error('Error processing job:', error);
      }
    });
  }
}
