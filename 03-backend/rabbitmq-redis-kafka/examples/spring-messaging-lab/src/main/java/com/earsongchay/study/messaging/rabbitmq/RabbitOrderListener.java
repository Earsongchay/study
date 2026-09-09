package com.earsongchay.study.messaging.rabbitmq;

import com.earsongchay.study.messaging.config.RabbitMqConfiguration;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class RabbitOrderListener {

    private static final Logger log = LoggerFactory.getLogger(RabbitOrderListener.class);

    @RabbitListener(queues = RabbitMqConfiguration.ORDERS_QUEUE)
    public void onOrderCommand(String payload) {
        // The container acknowledges only after this method returns successfully.
        // A production handler must validate schema and be idempotent before side effects.
        log.info("rabbit_order_received payload={}", payload);
    }
}

