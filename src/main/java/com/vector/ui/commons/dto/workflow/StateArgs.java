package com.vector.ui.commons.dto.workflow;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class StateArgs {

    @JsonProperty("label")
    private String label;

}
