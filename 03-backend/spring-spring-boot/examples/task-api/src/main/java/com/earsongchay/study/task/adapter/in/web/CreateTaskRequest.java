package com.earsongchay.study.task.adapter.in.web;

import com.earsongchay.study.task.application.port.in.TaskUseCase.CreateTaskCommand;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateTaskRequest(
        @NotBlank @Size(max = 200) String title,
        @Size(max = 2000) String description) {

    CreateTaskCommand toCommand() {
        return new CreateTaskCommand(title, description);
    }
}

