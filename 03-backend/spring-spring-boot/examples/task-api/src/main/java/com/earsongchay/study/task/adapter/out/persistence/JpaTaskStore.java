package com.earsongchay.study.task.adapter.out.persistence;

import com.earsongchay.study.task.application.port.in.TaskUseCase.PageQuery;
import com.earsongchay.study.task.application.port.in.TaskUseCase.PageResult;
import com.earsongchay.study.task.application.port.out.TaskStore;
import com.earsongchay.study.task.domain.Task;
import com.earsongchay.study.task.domain.TaskStatus;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

@Repository
public class JpaTaskStore implements TaskStore {
    private final SpringDataTaskRepository repository;

    public JpaTaskStore(SpringDataTaskRepository repository) {
        this.repository = repository;
    }

    @Override
    public Task save(Task task) {
        return toDomain(repository.save(toEntity(task)));
    }

    @Override
    public Optional<Task> findById(UUID id) {
        return repository.findById(id).map(JpaTaskStore::toDomain);
    }

    @Override
    public PageResult<Task> search(String text, TaskStatus status, Instant createdBefore, PageQuery pageQuery) {
        var specification = Specification
                .where(TaskSpecifications.titleContains(text))
                .and(TaskSpecifications.hasStatus(status))
                .and(TaskSpecifications.createdBefore(createdBefore));
        var pageable = PageRequest.of(pageQuery.page(), pageQuery.size(),
                Sort.by(Sort.Order.desc("createdAt"), Sort.Order.desc("id")));
        var page = repository.findAll(specification, pageable);
        return new PageResult<>(page.getContent().stream().map(JpaTaskStore::toDomain).toList(),
                page.getNumber(), page.getSize(), page.getTotalElements(), page.getTotalPages());
    }

    @Override
    public void delete(Task task) {
        repository.deleteById(task.id());
    }

    private static TaskEntity toEntity(Task task) {
        return new TaskEntity(task.id(), task.title(), task.description(), task.status(),
                task.createdAt(), task.completedAt(), task.version());
    }

    private static Task toDomain(TaskEntity entity) {
        return Task.rehydrate(entity.getId(), entity.getTitle(), entity.getDescription(),
                entity.getStatus(), entity.getCreatedAt(), entity.getCompletedAt(), entity.getVersion());
    }
}
