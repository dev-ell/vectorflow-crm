package com.vector.ui.commons.module.field;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
public class SectionConf {

    @JsonProperty("isMultipleEntriesAllowed")
    private boolean isMultipleEntriesAllowed;

    @JsonProperty("maxEntriesAllowed")
    private Long maxEntriesAllowed;

}
