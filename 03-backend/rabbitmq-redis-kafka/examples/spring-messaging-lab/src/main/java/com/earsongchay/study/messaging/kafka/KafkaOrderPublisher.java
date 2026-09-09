package com.earsongchay.study.messaging.kafka;

import com.earsongchay.study.messaging.config.KafkaConfiguration;
import com.earsongchay.study.messaging.domain.OrderEvent;
import java.util.concurrent.CompletableFuture;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;
import org.springframework.stereotype.Component;

@Component
public class KafkaOrderPublisher {

    private final KafkaTemplate<String, String> kafkaTemplate;

    public KafkaOrderPublisher(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public CompletableFuture<SendResult<String, String>> publish(OrderEvent event) {
        // orderId is the key, so events for one order stay in one partition.
        return kafkaTemplate.send(KafkaConfiguration.ORDERS_TOPIC, event.orderId(), event.toJson());
    }
}

