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
         |                                   |
 Producers/Consumers                KRaft Metadata



 ### Run

```
node scr/producer.js
```