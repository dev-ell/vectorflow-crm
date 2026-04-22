package com.vector.ui.commons.rest;

import java.time.Instant;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApiResponse {

    private Integer statusCode;

    @Builder.Default
    private Long timestamp = Instant.now().toEpochMilli();

    private Object status;

    private Object message;

    private String error;

    private Object result;

}
