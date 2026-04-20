package com.vector.ui.commons.dto.module;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class OrgMetaDataDTO {

    @JsonProperty("id")
    private Long id;

    @JsonProperty("org_id")
    private Long orgId;

    @JsonProperty("db_elastic_identifier")
    private String dbElasticIdentifier;

    @JsonProperty("db_mongo_identifier")
    private String dbMongoIdentifier;

    @JsonProperty("indx_id")
    private Long indxId;

    @JsonProperty("is_archived")
    private Boolean isArchived;

}
