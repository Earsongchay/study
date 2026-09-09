package com.earsongchay.study.messaging.api;

import com.earsongchay.study.messaging.domain.OrderEvent;
import com.earsongchay.study.messaging.kafka.KafkaOrderPublisher;
import com.earsongchay.study.messaging.rabbitmq.RabbitOrderPublisher;
import com.earsongchay.study.messaging.redis.OrderCache;
import java.util.Map;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderCache orderCache;
    private final RabbitOrderPublisher rabbitPublisher;
    private final KafkaOrderPublisher kafkaPublisher;

    public OrderController(
            OrderCache orderCache,
            RabbitOrderPublisher rabbitPublisher,
            KafkaOrderPublisher kafkaPublisher
    ) {
        this.orderCache = orderCache;
        this.rabbitPublisher = rabbitPublisher;
        this.kafkaPublisher = kafkaPublisher;
    }

    @PostMapping
    ResponseEntity<Map<String, String>> create(@RequestBody CreateOrderRequest request) {
        OrderEvent event = OrderEvent.placed(request.orderId(), request.customerId(), request.total());

        // This intentionally demonstrates three clients, not a safe multi-system transaction.
        // The capstone replaces direct publication with a database transaction + outbox.
        orderCache.put(event);
        rabbitPublisher.publish(event);
        kafkaPublisher.publish(event).join();

        return ResponseEntity.accepted().body(Map.of(
                "eventId", event.eventId(),
                "orderId", event.orderId(),
                "status", "published"
        ));
    }

    @GetMapping(value = "/{orderId}", produces = MediaType.APPLICATION_JSON_VALUE)
    ResponseEntity<String> get(@PathVariable String orderId) {
        return orderCache.get(orderId)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}

