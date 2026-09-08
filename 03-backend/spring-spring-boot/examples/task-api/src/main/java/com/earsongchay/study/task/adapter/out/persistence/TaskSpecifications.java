package com.earsongchay.study.task.adapter.out.persistence;

import com.earsongchay.study.task.domain.TaskStatus;
import org.springframework.data.jpa.domain.Specification;

import java.time.Instant;
import java.util.Locale;

final class TaskSpecifications {
    private TaskSpecifications() {}

    static Specification<TaskEntity> titleContains(String text) {
        return (root, query, cb) -> text == null || text.isBlank()
                ? cb.conjunction()
                : cb.like(cb.lower(root.get("title")),
                        "%" + text.trim().toLowerCase(Locale.ROOT) + "%");
    }

    static Specification<TaskEntity> hasStatus(TaskStatus status) {
        return (root, query, cb) -> status == null
                ? cb.conjunction()
                : cb.equal(root.get("status"), status);
    }

    static Specification<TaskEntity> createdBefore(Instant before) {
        return (root, query, cb) -> before == null
                ? cb.conjunction()
                : cb.lessThan(root.get("createdAt"), before);
    }
}

