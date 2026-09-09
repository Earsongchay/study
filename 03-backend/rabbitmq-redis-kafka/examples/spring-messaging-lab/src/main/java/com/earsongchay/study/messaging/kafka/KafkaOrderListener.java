package com.earsongchay.study.messaging.kafka;

import com.earsongchay.study.messaging.config.KafkaConfiguration;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class KafkaOrderListener {

    private static final Logger log = LoggerFactory.getLogger(KafkaOrderListener.class);

    @KafkaListener(topics = KafkaConfiguration.ORDERS_TOPIC)
    public void onOrderEvent(ConsumerRecord<String, String> record) {
        // Record acknowledgement happens after successful method completion.
        log.info("kafka_order_received key={} partition={} offset={} payload={}",
                record.key(), record.partition(), record.offset(), record.value());
    }
}

