package com.vector.ui.commons.dto.module.render;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.module.FieldDTO;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class PageLayoutRenderDTO {

    @JsonProperty("moduleId")
    private Long moduleId;

    @JsonProperty("layout")
    private LayoutRenderDTO layout;

    @JsonProperty("totalFields")
    private Integer totalFields;

    @JsonProperty("unsedFields")
    private List<FieldDTO> unsedFields;

    @JsonProperty("searchableFields")
    private List<FieldDTO> searchableFields;

}
