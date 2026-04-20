package com.vector.ui.commons.dto.workflow;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class WorkflowNodeDTO extends BaseDTO {

    @JsonProperty("bot_id")
    private Long botId;

    @JsonProperty("bot_name")
    private String botName;

    @JsonProperty("node_id")
    private String nodeId;

    @JsonProperty("node_name")
    private String nodeName;

    @JsonProperty("label")
    private String label;

    @JsonProperty("node_data")
    private WorkflowNodeDataDTO nodeData;
}
