package com.vector.ui.commons.dto.module;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class ModuleLinkRenderDTO {

    private Long id;

    @JsonProperty("targetModule")
    private ModuleDTO targetModule;

    @JsonProperty("sourceModule")
    private ModuleDTO sourceModule;

    @JsonProperty("targetField")
    private FieldDTO targetField;

    @JsonProperty("sourceField")
    private FieldDTO sourceField;

    @JsonProperty("isActive")
    private Boolean isActive;

    @JsonProperty("updatedBy")
    private Long updatedBy;

    @JsonProperty("createdAt")
    private Date createdAt;

    @JsonProperty("updatedAt")
    private Date updatedAt;

}
