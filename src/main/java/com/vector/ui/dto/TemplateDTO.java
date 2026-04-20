package com.vector.ui.dto;

import java.util.List;
import java.util.Set;

import org.springframework.web.multipart.MultipartFile;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;
import com.vector.ui.commons.enums.TemplateCheckpoint;

import lombok.Data;

@Data
public class TemplateDTO extends BaseDTO {

    @JsonProperty("label")
    private String label;

    @JsonProperty("industries")
    private List<Long> industries;

    @JsonProperty("teamSizes")
    private List<String> teamSizes;

    @JsonProperty("iconURL")
    private String iconURL;

    @JsonProperty("iconFile")
    private MultipartFile iconFile;

    @JsonProperty("tags")
    private Set<String> tags;

    @JsonProperty("status")
    private boolean status;

    @JsonProperty("roles")
    private List<Long> roles;

    @JsonProperty("workflows")
    private List<Long> workflows;

    @JsonProperty("checkpoint")
    private TemplateCheckpoint checkpoint;
}
