package com.vector.ui.commons.module.distribution;

import com.vector.ui.commons.enums.DistributionMethod.Name;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class FixedStickyDistributionTechnique extends DistributionTechnique {

  public FixedStickyDistributionTechnique() {
    super(Name.FIXED_STICKY);
  }

  private String assignmentFieldIdentifier;

}
