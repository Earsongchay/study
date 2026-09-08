package com.earsongchay.study.task.application.port.out;

import com.earsongchay.study.task.application.port.in.TaskUseCase.PageQuery;
import com.earsongchay.study.task.application.port.in.TaskUseCase.PageResult;
import com.earsongchay.study.task.domain.Task;
import com.earsongchay.study.task.domain.TaskStatus;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

public interface TaskStore {
    Task save(Task task);
    Optional<Task> findById(UUID id);
    PageResult<Task> search(String text, TaskStatus status, Instant createdBefore, PageQuery pageQuery);
    void delete(Task task);
}
