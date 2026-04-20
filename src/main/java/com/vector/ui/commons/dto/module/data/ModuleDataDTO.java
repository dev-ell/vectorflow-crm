package com.vector.ui.commons.dto.module.data;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.query.FileStatDTO;
import com.vector.ui.commons.dto.query.ModuleAssociationData;
import com.vector.ui.commons.enums.GroupPermission;

import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class ModuleDataDTO {

    @JsonProperty("id")
    protected String id;

    @JsonProperty("orgId")
    protected Long orgId;

    @JsonProperty("moduleId")
    protected Long moduleId;

    @JsonProperty("stateId")
    protected Long stateId;

    @JsonProperty("tags")
    protected List<Long> tags;

    @JsonProperty("data")
    protected Map<String, Object> data;

    @JsonProperty("sectionData")
    protected List<Map<String, Object>> sectionData;

    @JsonProperty("moduleAssociations")
    protected List<ModuleAssociationData> moduleData;

    @JsonProperty("uniqueFields")
    protected Map<String, String> uniqueFields;

    @JsonProperty("fileStats")
    protected List<FileStatDTO> fileStats;

    @JsonProperty("hiddenFieldIds")
    private List<String> hiddenFieldIds;

    @JsonProperty("hiddenSectionIds")
    private List<Long> hiddenSectionIds;

    @JsonProperty("mandatoryFieldIds")
    private List<String> mandatoryFieldIds;

    @JsonProperty("readonlyFieldIds")
    private List<String> readonlyFieldIds;

    @JsonProperty("readonlySectionIds")
    private List<Long> readonlySectionIds;

    @JsonProperty("isDeleted")
    protected Boolean isDeleted = false;

    @JsonProperty("assignedTo")
    protected Long assignedTo;

    @JsonProperty("createdBy")
    protected Long createdBy;

    @JsonProperty("updatedBy")
    protected Long updatedBy;

    @JsonProperty("assignedAt")
    protected Date assignedAt;

    @JsonProperty("createdAt")
    protected Date createdAt;

    @JsonProperty("updatedAt")
    protected Date updatedAt;

    @JsonProperty("userPermission")
    private GroupPermission userPermission;

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }

        if (!super.equals(obj)) {
            return false;
        }

        if (getClass() != obj.getClass()) {
            return false;
        }

        ModuleDataDTO other = (ModuleDataDTO) obj;
        return Objects.equals(id, other.id);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(id);
    }

}
