package com.vector.ui.commons.dto.workflow;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
public class TransitionArgs {

    @JsonProperty("label")
    private String label;
}
