package com.vector.ui.conf.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;

import com.vector.ui.commons.rest.JWTResponse;

@FeignClient(value = "workflowBuilderAuthFeignClient", url = "http://localhost:8000")
public interface WorkflowBuilderAuthFeignClient {

    @GetMapping("/api/v1/workflow/auth")
    public ResponseEntity<JWTResponse> getWorkflowAuthToken();

}
