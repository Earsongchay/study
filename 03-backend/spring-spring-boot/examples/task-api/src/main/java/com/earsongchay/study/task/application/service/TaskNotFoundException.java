package com.earsongchay.study.task.application.service;

import java.util.UUID;

public final class TaskNotFoundException extends RuntimeException {
    public TaskNotFoundException(UUID id) {
        super("Task %s was not found".formatted(id));
    }
}

