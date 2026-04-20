package com.vector.ui.commons.module.distribution;

import com.vector.ui.commons.enums.DistributionMethod;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class RoundRobinDistributionTechnique extends DistributionTechnique {

  public RoundRobinDistributionTechnique() {
    super(DistributionMethod.Name.ROUND_ROBIN);
  }

}
