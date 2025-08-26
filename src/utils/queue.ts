import Bull from 'bull';

const jobQueue = new Bull('jobQueue', { redis: { host: '127.0.0.1', port: 6379 } });

export function addJob(data: any) {
  jobQueue.add(data);
}

export function processJobs() {
  jobQueue.process(async (job) => {
    try {
      // Process job
      console.log(`Processing job ${job.id}`);
      // Simulate job completion
      return Promise.resolve();
    } catch (error) {
      console.error(`Job ${job.id} failed:`, error);
      throw error;
    }
  });
}

jobQueue.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

jobQueue.on('failed', (job, err) => {
  console.error(`Job ${job.id} failed with error:`, err);
});
