package com.vector.ui.commons.dto.workflow;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
public class AllowedUserAndRolesDetails {

    @JsonProperty("id")
    private Long id;

    @JsonProperty("name")
    private String name;

    @JsonProperty("isChecked")
    private Boolean isChecked;

    @JsonProperty("type")
    private String type;
}
