package com.vector.ui.commons.dto.module.data;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.enums.TagAction;

import lombok.Data;

@Data
public class UpdateTagsDTO {

    @JsonProperty("docIds")
    private List<String> docIds;

    @JsonProperty("tagIds")
    private List<Long> tagIds;

    @JsonProperty("action")
    private TagAction action;
}
