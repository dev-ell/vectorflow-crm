package com.vector.ui.commons.module.distribution;

import com.vector.ui.commons.enums.DistributionMethod;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class LoadBalancingDistributionTechnique extends DistributionTechnique {

  public LoadBalancingDistributionTechnique() {
    super(DistributionMethod.Name.LOAD_BALANCING);
  }

}
