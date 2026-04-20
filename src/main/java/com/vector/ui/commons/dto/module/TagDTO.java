package com.vector.ui.commons.dto.module;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;
import com.vector.ui.commons.enums.RefType;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class TagDTO extends BaseDTO {

    @Positive(message = "Organization Id cannot be negative!")
    @JsonProperty("organizationId")
    private Long organizationId;

    @NotBlank(message = "Label is mandatory!")
    @JsonProperty("label")
    private String label;

    @JsonProperty("color")
    private String color;

    @JsonProperty("scope")
    private RefType scope;

}
