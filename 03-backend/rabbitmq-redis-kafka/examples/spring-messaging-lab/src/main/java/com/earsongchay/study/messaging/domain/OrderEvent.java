package com.earsongchay.study.messaging.domain;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Objects;
import java.util.UUID;

public record OrderEvent(
        String eventId,
        String eventType,
        int schemaVersion,
        String orderId,
        String customerId,
        BigDecimal total,
        Instant occurredAt
) {
    public OrderEvent {
        eventId = requireText(eventId, "eventId");
        eventType = requireText(eventType, "eventType");
        orderId = requireText(orderId, "orderId");
        customerId = requireText(customerId, "customerId");
        Objects.requireNonNull(total, "total must not be null");
        Objects.requireNonNull(occurredAt, "occurredAt must not be null");
        if (schemaVersion < 1) {
            throw new IllegalArgumentException("schemaVersion must be positive");
        }
        if (total.signum() < 0) {
            throw new IllegalArgumentException("total must not be negative");
        }
    }

    public static OrderEvent placed(String orderId, String customerId, BigDecimal total) {
        return new OrderEvent(
                UUID.randomUUID().toString(),
                "OrderPlaced",
                1,
                orderId,
                customerId,
                total,
                Instant.now()
        );
    }

    public String toJson() {
        return """
                {"eventId":"%s","eventType":"%s","schemaVersion":%d,"orderId":"%s","customerId":"%s","total":%s,"occurredAt":"%s"}
                """.formatted(
                escape(eventId),
                escape(eventType),
                schemaVersion,
                escape(orderId),
                escape(customerId),
                total.toPlainString(),
                occurredAt
        ).strip();
    }

    private static String requireText(String value, String name) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(name + " must not be blank");
        }
        return value;
    }

    static String escape(String value) {
        return value
                .replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\b", "\\b")
                .replace("\f", "\\f")
                .replace("\n", "\\n")
                .replace("\r", "\\r")
                .replace("\t", "\\t");
    }
}

