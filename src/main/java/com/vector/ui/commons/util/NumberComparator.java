package com.vector.ui.commons.util;

import java.util.Comparator;

public class NumberComparator implements Comparator<Object> {

  @Override
  public int compare(Object o1, Object o2) {
    if (o1 instanceof Number && o2 instanceof Number) {
      double doubleValue1 = ((Number) o1).doubleValue();
      double doubleValue2 = ((Number) o2).doubleValue();

      return Double.compare(doubleValue1, doubleValue2);
    } else {
      throw new IllegalArgumentException("Values are not numeric.");
    }
  }
}
