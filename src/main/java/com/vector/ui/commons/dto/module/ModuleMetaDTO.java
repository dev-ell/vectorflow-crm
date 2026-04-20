package com.vector.ui.commons.dto.module;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonInclude.Include;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@JsonInclude(Include.NON_NULL)
@EqualsAndHashCode(callSuper = false)
public class ModuleMetaDTO extends BaseDTO {

    @JsonProperty("label")
    private String label;

    @JsonProperty("tableName")
    private String tableName;

    @JsonProperty("isSystemDefined")
    private Boolean isSystemDefined;

}
