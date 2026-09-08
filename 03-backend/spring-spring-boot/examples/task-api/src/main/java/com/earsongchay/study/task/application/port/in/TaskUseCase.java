package com.earsongchay.study.task.application.port.in;

import com.earsongchay.study.task.domain.TaskStatus;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public interface TaskUseCase {
    TaskResult create(CreateTaskCommand command);
    TaskResult get(UUID id);
    PageResult<TaskResult> search(TaskFilter filter, PageQuery pageQuery);
    TaskResult complete(UUID id);
    void delete(UUID id);

    record CreateTaskCommand(String title, String description) {}
    record TaskFilter(String text, TaskStatus status, Instant createdBefore) {}
    record PageQuery(int page, int size) {}
    record PageResult<T>(List<T> content, int page, int size, long totalElements, int totalPages) {}
    record TaskResult(UUID id, String title, String description, TaskStatus status,
                      Instant createdAt, Instant completedAt, long version) {}
}
