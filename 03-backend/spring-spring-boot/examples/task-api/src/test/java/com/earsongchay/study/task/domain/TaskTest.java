package com.earsongchay.study.task.domain;

import org.junit.jupiter.api.Test;

import java.time.Instant;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class TaskTest {
    private static final Instant CREATED = Instant.parse("2026-09-08T10:00:00Z");
    private static final Instant COMPLETED = Instant.parse("2026-09-08T11:00:00Z");

    @Test
    void completesAnOpenTask() {
        var task = Task.create("Learn Spring", "Understand proxies", CREATED);

        task.complete(COMPLETED);

        assertThat(task.status()).isEqualTo(TaskStatus.COMPLETED);
        assertThat(task.completedAt()).isEqualTo(COMPLETED);
    }

    @Test
    void cannotCompleteTaskTwice() {
        var task = Task.create("Learn Spring", null, CREATED);
        task.complete(COMPLETED);

        assertThatThrownBy(() -> task.complete(COMPLETED.plusSeconds(60)))
                .isInstanceOf(TaskAlreadyCompletedException.class);
    }
}

