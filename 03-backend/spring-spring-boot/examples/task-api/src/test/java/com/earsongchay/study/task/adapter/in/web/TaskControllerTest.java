package com.earsongchay.study.task.adapter.in.web;

import com.earsongchay.study.task.application.port.in.TaskUseCase;
import com.earsongchay.study.task.application.port.in.TaskUseCase.TaskResult;
import com.earsongchay.study.task.config.SecurityConfiguration;
import com.earsongchay.study.task.domain.TaskStatus;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(TaskController.class)
@Import({SecurityConfiguration.class, ApiExceptionHandler.class})
class TaskControllerTest {
    @Autowired MockMvc mvc;
    @MockitoBean TaskUseCase useCase;

    @Test
    void createsTaskAndReturnsLocation() throws Exception {
        var id = UUID.randomUUID();
        when(useCase.create(any())).thenReturn(new TaskResult(id, "Learn Spring", null,
                TaskStatus.OPEN, Instant.parse("2026-09-08T10:00:00Z"), null, 0));

        mvc.perform(post("/api/tasks")
                        .with(jwt())
                        .contentType("application/json")
                        .content("{\"title\":\"Learn Spring\"}"))
                .andExpect(status().isCreated())
                .andExpect(header().string("Location", "/api/tasks/" + id))
                .andExpect(jsonPath("$.status").value("OPEN"));
    }

    @Test
    void rejectsBlankTitle() throws Exception {
        mvc.perform(post("/api/tasks")
                        .with(jwt())
                        .contentType("application/json")
                        .content("{\"title\":\"   \"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION_FAILED"))
                .andExpect(jsonPath("$.fields.title").exists());
    }
}
