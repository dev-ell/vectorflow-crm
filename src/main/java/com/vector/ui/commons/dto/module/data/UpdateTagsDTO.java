package com.vector.ui.commons.dto.module.data;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.enums.TagAction;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UpdateTagsDTO {

    @NotNull
    @JsonProperty("docIds")
    private List<String> docIds;

    @NotNull
    @JsonProperty("tagIds")
    private List<Long> tagIds;

    @NotNull
    @JsonProperty("action")
    private TagAction action;
}
