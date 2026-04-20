package com.vector.ui.commons.dto.module;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;
import com.vector.ui.commons.enums.ModuleType;
import com.vector.ui.commons.enums.RefType;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class ModuleDTO extends BaseDTO {

    @JsonProperty("scope")
    private RefType scope;

    @JsonProperty("referenceId")
    private Long referenceId;

    @NotBlank(message = "Label is mandatory!")
    @JsonProperty("label")
    private String label;

    @JsonProperty("type")
    private ModuleType type;

    @JsonProperty("position")
    private Integer position = 1;

    // @NotEmpty(message = "Permissions are mandatory")
    @JsonProperty("permissions")
    private Map<Long, List<Long>> permissions = new HashMap<>();

    @JsonProperty("isSystemDefined")
    private Boolean isSystemDefined;

}
