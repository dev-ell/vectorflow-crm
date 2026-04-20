package com.vector.ui.commons.dto.module;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class ModuleLinkDTO {

    private Long id;

    @JsonProperty("targetModule")
    private Long targetModule;

    @JsonProperty("sourceModule")
    private Long sourceModule;

    @JsonProperty("targetField")
    private Long targetField;

    @JsonProperty("sourceField")
    private Long sourceField;

    @JsonProperty("isActive")
    private Boolean isActive;

    @JsonProperty("updatedBy")
    private Long updatedBy;

    @JsonProperty("createdAt")
    private Date createdAt;

    @JsonProperty("updatedAt")
    private Date updatedAt;
}
