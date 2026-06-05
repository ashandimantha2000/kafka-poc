import { Kafka } from "kafkajs";

export const KafkaInit = new Kafka({
  clientId: 'kafka-poc',
  brokers: ['localhost:9092'],
})