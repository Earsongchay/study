package com.earsongchay.study.task.adapter.in.web;

import com.earsongchay.study.task.application.port.in.TaskUseCase.PageResult;
import com.earsongchay.study.task.application.port.in.TaskUseCase.TaskResult;

import java.util.List;

public record TaskPageResponse(List<TaskResponse> content, int page, int size,
                               long totalElements, int totalPages) {
    static TaskPageResponse from(PageResult<TaskResult> result) {
        return new TaskPageResponse(result.content().stream().map(TaskResponse::from).toList(),
                result.page(), result.size(), result.totalElements(), result.totalPages());
    }
}

