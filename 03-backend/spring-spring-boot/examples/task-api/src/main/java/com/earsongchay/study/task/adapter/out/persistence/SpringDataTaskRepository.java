package com.earsongchay.study.task.adapter.out.persistence;

import com.earsongchay.study.task.domain.TaskStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public interface SpringDataTaskRepository extends
        JpaRepository<TaskEntity, UUID>, JpaSpecificationExecutor<TaskEntity> {

    // 1. Derived query: excellent for simple, fixed predicates.
    Page<TaskEntity> findByStatusOrderByCreatedAtDesc(TaskStatus status, Pageable pageable);

    // 2. JPQL: explicit query over entity and Java field names.
    @Query("select t from TaskEntity t where t.createdAt < :before order by t.createdAt desc")
    List<TaskEntity> findCreatedBefore(@Param("before") Instant before);

    // 3. Native SQL: use for database features or measured tuning.
    @Query(value = "select count(*) from tasks where status = :status", nativeQuery = true)
    long countByStatusNative(@Param("status") String status);

    // 4. Interface projection: select only fields needed by a read model.
    List<TaskTitleView> findTop10ByTitleContainingIgnoreCaseOrderByCreatedAtDesc(String text);
}

