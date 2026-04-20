package com.vector.ui.commons.dto.workflow;

import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CloneWorkflowRequestDTO {

    @JsonProperty("orgId")
    private Long orgId;

    @JsonProperty("userId")
    private Long userId;

    @JsonProperty("userName")
    private String userName;

    @JsonProperty("templateModulesToOrgModulesMap")
    private Map<Long, Long> templateModulesToOrgModulesMap;

    @JsonProperty("templateWorkflowIds")
    private List<Long> templateWorkflowIds;

}
