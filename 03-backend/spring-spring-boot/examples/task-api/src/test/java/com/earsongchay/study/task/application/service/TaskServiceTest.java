package com.earsongchay.study.task.application.service;

import com.earsongchay.study.task.application.port.in.TaskUseCase.CreateTaskCommand;
import com.earsongchay.study.task.application.port.in.TaskUseCase.PageQuery;
import com.earsongchay.study.task.application.port.in.TaskUseCase.PageResult;
import com.earsongchay.study.task.application.port.out.TaskStore;
import com.earsongchay.study.task.domain.Task;
import com.earsongchay.study.task.domain.TaskStatus;
import org.junit.jupiter.api.Test;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class TaskServiceTest {
    private static final Instant NOW = Instant.parse("2026-09-08T10:00:00Z");

    @Test
    void createsTaskWithoutStartingSpring() {
        var store = new InMemoryTaskStore();
        var service = new TaskService(store, Clock.fixed(NOW, ZoneOffset.UTC));

        var result = service.create(new CreateTaskCommand("Learn Spring", "Code the example"));

        assertThat(result.status()).isEqualTo(TaskStatus.OPEN);
        assertThat(result.createdAt()).isEqualTo(NOW);
        assertThat(store.findById(result.id())).isPresent();
    }

    private static final class InMemoryTaskStore implements TaskStore {
        private final Map<UUID, Task> tasks = new LinkedHashMap<>();

        @Override public Task save(Task task) { tasks.put(task.id(), task); return task; }
        @Override public Optional<Task> findById(UUID id) { return Optional.ofNullable(tasks.get(id)); }
        @Override public PageResult<Task> search(String text, TaskStatus status, Instant before,
                                                 PageQuery pageQuery) {
            return new PageResult<>(java.util.List.of(), pageQuery.page(), pageQuery.size(), 0, 0);
        }
        @Override public void delete(Task task) { tasks.remove(task.id()); }
    }
}
