import { KafkaInit } from "./kafka.init.js";

const producer = KafkaInit.producer();

await producer.connect();
await producer.send({
  topic: "test-topic",
  messages: [{ value: "Hello KafkaJS user!" }],
});

await producer.disconnect();
