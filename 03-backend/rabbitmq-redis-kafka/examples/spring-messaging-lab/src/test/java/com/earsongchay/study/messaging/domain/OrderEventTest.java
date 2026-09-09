package com.earsongchay.study.messaging.domain;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatIllegalArgumentException;

import java.math.BigDecimal;
import org.junit.jupiter.api.Test;

class OrderEventTest {

    @Test
    void createsVersionedJsonEnvelopeAndEscapesText() {
        OrderEvent event = OrderEvent.placed("order-\"7", "customer\\9", new BigDecimal("19.95"));

        assertThat(event.toJson())
                .contains("\"eventType\":\"OrderPlaced\"")
                .contains("\"schemaVersion\":1")
                .contains("\"orderId\":\"order-\\\"7\"")
                .contains("\"customerId\":\"customer\\\\9\"")
                .contains("\"total\":19.95");
    }

    @Test
    void rejectsNegativeTotal() {
        assertThatIllegalArgumentException()
                .isThrownBy(() -> OrderEvent.placed("order-1", "customer-1", new BigDecimal("-0.01")))
                .withMessage("total must not be negative");
    }
}

