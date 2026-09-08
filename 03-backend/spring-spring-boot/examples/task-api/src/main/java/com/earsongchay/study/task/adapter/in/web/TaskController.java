package com.earsongchay.study.task.adapter.in.web;

import com.earsongchay.study.task.application.port.in.TaskUseCase;
import com.earsongchay.study.task.application.port.in.TaskUseCase.PageQuery;
import com.earsongchay.study.task.application.port.in.TaskUseCase.TaskFilter;
import com.earsongchay.study.task.domain.TaskStatus;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.time.Instant;
import java.util.UUID;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private static final int MAX_PAGE_SIZE = 100;
    private final TaskUseCase useCase;

    public TaskController(TaskUseCase useCase) {
        this.useCase = useCase;
    }

    @PostMapping
    ResponseEntity<TaskResponse> create(@Valid @RequestBody CreateTaskRequest request) {
        var response = TaskResponse.from(useCase.create(request.toCommand()));
        return ResponseEntity.created(URI.create("/api/tasks/" + response.id())).body(response);
    }

    @GetMapping("/{id}")
    TaskResponse get(@PathVariable UUID id) {
        return TaskResponse.from(useCase.get(id));
    }

    @GetMapping
    TaskPageResponse search(
            @RequestParam(required = false) String text,
            @RequestParam(required = false) TaskStatus status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
            Instant createdBefore,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        var safeSize = Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
        var safePage = Math.max(page, 0);
        var result = useCase.search(new TaskFilter(text, status, createdBefore),
                new PageQuery(safePage, safeSize));
        return TaskPageResponse.from(result);
    }

    @PatchMapping("/{id}/complete")
    TaskResponse complete(@PathVariable UUID id) {
        return TaskResponse.from(useCase.complete(id));
    }

    @DeleteMapping("/{id}")
    ResponseEntity<Void> delete(@PathVariable UUID id) {
        useCase.delete(id);
        return ResponseEntity.noContent().build();
    }
}
