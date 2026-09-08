package com.earsongchay.study.task.adapter.in.web;

import com.earsongchay.study.task.application.port.in.TaskUseCase.TaskResult;
import com.earsongchay.study.task.domain.TaskStatus;

import java.time.Instant;
import java.util.UUID;

public record TaskResponse(UUID id, String title, String description, TaskStatus status,
                           Instant createdAt, Instant completedAt, long version) {
    static TaskResponse from(TaskResult result) {
        return new TaskResponse(result.id(), result.title(), result.description(), result.status(),
                result.createdAt(), result.completedAt(), result.version());
    }
}

