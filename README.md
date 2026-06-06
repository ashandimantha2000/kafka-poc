# Kafka Proof of Concept
## Producers and Consumers with KRaft Controller


                 +-------------------+
                 | Kafka Node #1     |
                 |                   |
                 | Broker            |
                 | Controller        |
                 +---------+---------+
                           |
         +-----------------+-----------------+
         |                                   |
    9092 (Clients)                     9093 (Controller)

##

Producers/Consumers -> `9092 (Clients)`

KRaft Metadata -> `9093 (Controller)`

##

### Run the Docker Compose

```
docker compose up -d
```

### Run the Producer

```
node scr/producer.js
```

 ### Run the Consumer

```
node scr/consumer.js
```