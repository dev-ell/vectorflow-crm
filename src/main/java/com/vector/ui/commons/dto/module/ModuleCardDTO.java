package com.vector.ui.commons.dto.module;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.validation.constraints.Positive;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class ModuleCardDTO {

    protected Long id;

    @Positive(message = "Organization Id cannot be negative!")
    @JsonProperty("organizationId")
    private Long organizationId;

    @JsonProperty("userId")
    private Long userId;

    @JsonProperty("moduleId")
    private Long moduleId;

    @JsonProperty("fieldId")
    private Long fieldId;

    @JsonProperty("updatedBy")
    private Long updatedBy;

    @JsonProperty("createdAt")
    private Date createdAt;

    @JsonProperty("updatedAt")
    private Date updatedAt;
}
