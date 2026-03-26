import { Redis } from "ioredis";

<<<<<<< HEAD
const redisUrl = process.env.REDIS_URL;
const isRedisEnabled = Boolean(redisUrl);

const createNoopRedis = () => ({
  status: "disabled",
  async get() {
    return null;
  },
  async set() {
    return "OK";
  },
  async setex() {
    return "OK";
  },
  async del() {
    return 0;
  },
  async call() {
    return null;
  },
  async quit() {
    return "OK";
  },
  on() {},
});

const redis = isRedisEnabled
  ? new Redis(redisUrl, {
      maxRetriesPerRequest: null,
      tls: redisUrl.includes("rediss://") ? {} : undefined,
      enableReadyCheck: false,
    })
  : createNoopRedis();

=======
const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379";
const redis = new Redis(redisUrl, {
  maxRetriesPerRequest: null,
  tls: redisUrl.includes("rediss://") ? {} : undefined,
  enableReadyCheck: false,
});

>>>>>>> 2e788c2a40f70bdb04e8c026b891d8c941582e40
redis.on("connect", () => {
  console.log("Redis connected");
});

redis.on("error", (err) => {
  console.error("Redis error", err);
});

<<<<<<< HEAD
if (!isRedisEnabled) {
  console.warn("REDIS_URL missing. Redis-backed features are running in degraded mode.");
}

=======
>>>>>>> 2e788c2a40f70bdb04e8c026b891d8c941582e40
export default redis;
