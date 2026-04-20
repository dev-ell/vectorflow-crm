package com.vector.ui.commons.dto.vector;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true, includeFieldNames = true)
public class VectorwebTeamSizeResponse {

    @JsonProperty("team-size")
    private List<String> teamSize;

}
