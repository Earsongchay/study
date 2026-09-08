package com.earsongchay.study.task.application.service;

import com.earsongchay.study.task.application.port.in.TaskUseCase;
import com.earsongchay.study.task.application.port.out.TaskStore;
import com.earsongchay.study.task.domain.Task;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.util.UUID;

@Service
@Transactional
public class TaskService implements TaskUseCase {
    private final TaskStore store;
    private final Clock clock;

    public TaskService(TaskStore store, Clock clock) {
        this.store = store;
        this.clock = clock;
    }

    @Override
    public TaskResult create(CreateTaskCommand command) {
        var task = Task.create(command.title(), command.description(), clock.instant());
        return toResult(store.save(task));
    }

    @Override
    @Transactional(readOnly = true)
    public TaskResult get(UUID id) {
        return toResult(find(id));
    }

    @Override
    @Transactional(readOnly = true)
    public PageResult<TaskResult> search(TaskFilter filter, PageQuery pageQuery) {
        var page = store.search(filter.text(), filter.status(), filter.createdBefore(), pageQuery);
        return new PageResult<>(page.content().stream().map(TaskService::toResult).toList(),
                page.page(), page.size(), page.totalElements(), page.totalPages());
    }

    @Override
    public TaskResult complete(UUID id) {
        var task = find(id);
        task.complete(clock.instant());
        return toResult(store.save(task));
    }

    @Override
    public void delete(UUID id) {
        store.delete(find(id));
    }

    private Task find(UUID id) {
        return store.findById(id).orElseThrow(() -> new TaskNotFoundException(id));
    }

    private static TaskResult toResult(Task task) {
        return new TaskResult(task.id(), task.title(), task.description(), task.status(),
                task.createdAt(), task.completedAt(), task.version());
    }
}
