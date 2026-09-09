package com.earsongchay.study.messaging.rabbitmq;

import com.earsongchay.study.messaging.config.RabbitMqConfiguration;
import com.earsongchay.study.messaging.domain.OrderEvent;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
public class RabbitOrderPublisher {

    private final RabbitTemplate rabbitTemplate;

    public RabbitOrderPublisher(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void publish(OrderEvent event) {
        rabbitTemplate.convertAndSend(
                RabbitMqConfiguration.ORDERS_EXCHANGE,
                RabbitMqConfiguration.ROUTING_KEY,
                event.toJson(),
                message -> {
                    message.getMessageProperties().setMessageId(event.eventId());
                    message.getMessageProperties().setContentType("application/json");
                    message.getMessageProperties().setHeader("eventType", event.eventType());
                    return message;
                }
        );
    }
}

