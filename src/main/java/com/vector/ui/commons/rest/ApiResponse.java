package com.vector.ui.commons.rest;

import java.time.Instant;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ApiResponse {

    private int statusCode;

    @Builder.Default
    private long timestamp = Instant.now().toEpochMilli();

    private Object status;

    private Object message;

    private String error;

    private Object result;

}
