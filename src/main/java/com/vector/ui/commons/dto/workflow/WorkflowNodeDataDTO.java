package com.vector.ui.commons.dto.workflow;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonInclude.Include;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

/**
 * The Class WorkflowNodeDataDTO.
 *
 * @author priyanka
 */
@Data
@JsonInclude(value = Include.NON_NULL)
public class WorkflowNodeDataDTO {

    @JsonProperty("stateArgs")
    private StateArgs stateArgs;

    @JsonProperty("transitionArgs")
    private TransitionArgs transitionArgs;

}
