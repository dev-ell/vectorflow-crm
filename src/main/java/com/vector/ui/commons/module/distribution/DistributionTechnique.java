package com.vector.ui.commons.module.distribution;

import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;
import com.vector.ui.commons.enums.DistributionMethod;

@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, include = JsonTypeInfo.As.EXISTING_PROPERTY, property = "name", visible = true)
@JsonSubTypes({
// @formatter:off
    @JsonSubTypes.Type(value = RoundRobinDistributionTechnique.class, name = DistributionMethod.Name.ROUND_ROBIN),
    @JsonSubTypes.Type(value = LoadBalancingDistributionTechnique.class, name = DistributionMethod.Name.LOAD_BALANCING),
    @JsonSubTypes.Type(value = FixedStickyDistributionTechnique.class, name = DistributionMethod.Name.FIXED_STICKY),
})
// @formatter:on

public abstract class DistributionTechnique {

    private String name;

    protected DistributionTechnique(String distributionTechnique) {
        this.name = distributionTechnique;
    }

    public String getName() {
        return name;
    }

}
