package com.earsongchay.study.task.domain;

import java.util.UUID;

public final class TaskAlreadyCompletedException extends RuntimeException {
    public TaskAlreadyCompletedException(UUID id) {
        super("Task %s is already completed".formatted(id));
    }
}

