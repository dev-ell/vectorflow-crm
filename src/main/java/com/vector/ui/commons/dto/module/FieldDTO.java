package com.vector.ui.commons.dto.module;

import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;
import com.vector.ui.commons.enums.FieldPermissionType;
import com.vector.ui.commons.enums.MetaType;
import com.vector.ui.commons.module.field.FieldConf;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
@JsonIgnoreProperties(ignoreUnknown = true)
public class FieldDTO extends BaseDTO {

    @JsonProperty("moduleId")
    private Long moduleId;

    @JsonProperty("virtualId")
    private String virtualId;

    @JsonProperty("label")
    private String label;

    @JsonProperty("attrId")
    private Long attrId;

    @JsonProperty("metaType")
    private MetaType metaType;

    @JsonProperty("fieldConf")
    private FieldConf fieldConf;

    @JsonProperty("queryIdentifier")
    private String queryIdentifier;

    @JsonProperty("virtualIdentifier")
    private String virtualIdentifier;

    @JsonProperty("permissions")
    private Map<FieldPermissionType, List<Long>> permissions;

    @JsonProperty("isEncryptable")
    private Boolean isEncryptable;

    @JsonProperty("isSearchable")
    private Boolean isSearchable;

    @JsonProperty("isSystemDefined")
    private Boolean isSystemDefined;

    @JsonProperty("isUnique")
    private Boolean isUnique;

    @JsonProperty("opType")
    private String opType;

    // copied over to LayoutToFieldMappingEntity
    @JsonProperty("isMandatory")
    private Boolean isMandatory;

    @JsonProperty("position")
    private Integer position;

    @JsonProperty("moduleLinkId")
    private Long moduleLinkId;

    @JsonProperty("sourceModuleId")
    private Long sourceModuleId;

    @JsonProperty("sourceFieldId")
    private Long sourceFieldId;

}
