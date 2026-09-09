package com.earsongchay.study.messaging.redis;

import com.earsongchay.study.messaging.domain.OrderEvent;
import java.time.Duration;
import java.util.Optional;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Component;

@Component
public class OrderCache {

    private static final Duration TTL = Duration.ofMinutes(10);
    private final StringRedisTemplate redisTemplate;

    public OrderCache(StringRedisTemplate redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    public void put(OrderEvent event) {
        redisTemplate.opsForValue().set(key(event.orderId()), event.toJson(), TTL);
    }

    public Optional<String> get(String orderId) {
        return Optional.ofNullable(redisTemplate.opsForValue().get(key(orderId)));
    }

    private String key(String orderId) {
        return "course:order:" + orderId;
    }
}

