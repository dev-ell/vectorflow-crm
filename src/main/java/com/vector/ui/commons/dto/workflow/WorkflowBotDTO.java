package com.vector.ui.commons.dto.workflow;

import java.sql.Timestamp;
import java.util.Date;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor

public class WorkflowBotDTO {

    @JsonProperty("id")
    private Long id;

    @JsonProperty("name")
    private String name;

    @JsonProperty("moduleName")
    private String moduleName;

    // name of this variable will be changed to moduleId in refactoring to moduleId
    @JsonProperty("channel_detail_id")
    private Long moduleId;

    @JsonProperty("organization_id")
    private Long organizationId;

    @JsonProperty("channel_type")
    private String channelType;

    @JsonProperty("is_deleted")
    private Boolean isDeleted;

    @JsonProperty("is_active")
    private Boolean isActive;

    @JsonProperty("created_at")
    private Timestamp createdAt;

    @JsonProperty("updatedAt")
    private Date updatedAt;

    @JsonProperty("description")
    private String description;

    @JsonProperty("createdBy")
    private String createdBy;

    @JsonProperty("updatedBy")
    private String updatedBy;

    @JsonProperty("is_anchor")
    private Boolean isAnchor;

    @JsonProperty("test_mode_enabled")
    @Builder.Default
    private Boolean testModeEnabled = false;

    /** should remove in refactoring, publish workflow */
    @JsonProperty("publish_workflow")
    private boolean publishWorkflow;

    /** publish workflow */
    @JsonProperty("use_workflow")
    private boolean useWorkflow;

}
