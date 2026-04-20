package com.vector.ui.commons.dto.workflow;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
@AllArgsConstructor
public class AssignmentDetailsDTO {

    @JsonProperty("moduleId")
    private Long moduleId;

    @JsonProperty("botId")
    private Long botId;

    @JsonProperty("transitionId")
    private Long transitionId;

    @JsonProperty("distributionTechnique")
    private String distributionTechnique;

    @JsonProperty("usersAndRolesList")
    private List<AllowedUserAndRolesDetails> usersAndRolesList;

}
