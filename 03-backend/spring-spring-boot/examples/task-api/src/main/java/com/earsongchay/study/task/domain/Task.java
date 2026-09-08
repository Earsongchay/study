package com.earsongchay.study.task.domain;

import java.time.Instant;
import java.util.Objects;
import java.util.UUID;

public final class Task {
    private final UUID id;
    private final String title;
    private final String description;
    private TaskStatus status;
    private final Instant createdAt;
    private Instant completedAt;
    private long version;

    private Task(UUID id, String title, String description, TaskStatus status,
                 Instant createdAt, Instant completedAt, long version) {
        this.id = Objects.requireNonNull(id);
        this.title = requireTitle(title);
        this.description = description;
        this.status = Objects.requireNonNull(status);
        this.createdAt = Objects.requireNonNull(createdAt);
        this.completedAt = completedAt;
        this.version = version;
    }

    public static Task create(String title, String description, Instant now) {
        return new Task(UUID.randomUUID(), title, description, TaskStatus.OPEN, now, null, 0);
    }

    public static Task rehydrate(UUID id, String title, String description, TaskStatus status,
                                 Instant createdAt, Instant completedAt, long version) {
        return new Task(id, title, description, status, createdAt, completedAt, version);
    }

    public void complete(Instant now) {
        if (status == TaskStatus.COMPLETED) {
            throw new TaskAlreadyCompletedException(id);
        }
        status = TaskStatus.COMPLETED;
        completedAt = Objects.requireNonNull(now);
    }

    private static String requireTitle(String value) {
        if (value == null || value.isBlank() || value.length() > 200) {
            throw new IllegalArgumentException("Title must contain 1 to 200 characters");
        }
        return value.trim();
    }

    public UUID id() { return id; }
    public String title() { return title; }
    public String description() { return description; }
    public TaskStatus status() { return status; }
    public Instant createdAt() { return createdAt; }
    public Instant completedAt() { return completedAt; }
    public long version() { return version; }
}

