import { Queue } from "bullmq";
import redis from "../configs/redis.js";

<<<<<<< HEAD
const isRedisAvailable = redis?.status && redis.status !== "disabled";

const emailQueue = isRedisAvailable
  ? new Queue("email-queue", {
      connection: redis,
      defaultJobOptions: {
        attempts: 5,
        backoff: {
          type: "exponential",
          delay: 3000,
        },
        removeOnComplete: 100,
        removeOnFail: 50,
        timeout: 30000, // ⏱ prevents stuck jobs
        failParentOnFailure: false,
      },
    })
  : {
      async add() {
        return { id: "noop-email-job" };
      },
    };
=======
const emailQueue = new Queue("email-queue", {
  connection: redis,
  defaultJobOptions: {
    attempts: 5,
    backoff: {
      type: "exponential",
      delay: 3000,
    },
    removeOnComplete: 100,
    removeOnFail: 50,
    timeout: 30000, // ⏱ prevents stuck jobs
    failParentOnFailure: false,
  },
});
>>>>>>> 2e788c2a40f70bdb04e8c026b891d8c941582e40

export default emailQueue;
