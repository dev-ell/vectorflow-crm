package com.vector.ui.commons.dto.module;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;
import com.vector.ui.commons.enums.RefType;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class TagDTO extends BaseDTO {

    @JsonProperty("organizationId")
    private Long organizationId;

    @JsonProperty("label")
    private String label;

    @JsonProperty("color")
    private String color;

    @JsonProperty("scope")
    private RefType scope;

}
