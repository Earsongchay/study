package com.earsongchay.study.messaging.api;

import java.math.BigDecimal;

public record CreateOrderRequest(String orderId, String customerId, BigDecimal total) {
}

