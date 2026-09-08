package com.earsongchay.study.task.adapter.in.web;

import com.earsongchay.study.task.application.service.TaskNotFoundException;
import com.earsongchay.study.task.domain.TaskAlreadyCompletedException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.LinkedHashMap;

@RestControllerAdvice
public class ApiExceptionHandler {

    @ExceptionHandler(TaskNotFoundException.class)
    ProblemDetail notFound(TaskNotFoundException exception) {
        return problem(HttpStatus.NOT_FOUND, "Task not found", "TASK_NOT_FOUND", exception.getMessage());
    }

    @ExceptionHandler(TaskAlreadyCompletedException.class)
    ProblemDetail conflict(TaskAlreadyCompletedException exception) {
        return problem(HttpStatus.CONFLICT, "Task state conflict", "TASK_ALREADY_COMPLETED",
                exception.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    ProblemDetail validation(MethodArgumentNotValidException exception) {
        var fields = new LinkedHashMap<String, String>();
        exception.getBindingResult().getFieldErrors()
                .forEach(error -> fields.putIfAbsent(error.getField(), error.getDefaultMessage()));
        var detail = problem(HttpStatus.BAD_REQUEST, "Validation failed", "VALIDATION_FAILED",
                "One or more request fields are invalid");
        detail.setProperty("fields", fields);
        return detail;
    }

    private static ProblemDetail problem(HttpStatus status, String title, String code, String detail) {
        var problem = ProblemDetail.forStatusAndDetail(status, detail);
        problem.setTitle(title);
        problem.setProperty("code", code);
        return problem;
    }
}

