package com.vector.ui.commons.util;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import com.vector.ui.commons.enums.OperatorType;

import lombok.experimental.UtilityClass;

@UtilityClass
public class OperatorClassifierUtil {

    public static List<OperatorType> getStandardOperators() {
        return Collections.unmodifiableList(Arrays.asList(OperatorType.EQUALS, OperatorType.DOES_NOT_EQUALS));
    }

    public static List<OperatorType> getStringOperators() {
        return Collections.unmodifiableList(Arrays.asList(OperatorType.STARTS_WITH, OperatorType.ENDS_WITH, OperatorType.CONTAINS));
    }

    public static List<OperatorType> getNumericOperators() {
        return Collections.unmodifiableList(Arrays.asList(OperatorType.LESS_THAN, OperatorType.LESS_THAN_EQUALS, OperatorType.GREATER_THAN,
                OperatorType.GREATER_THAN_EQUALS));
    }

    public static List<OperatorType> getDateOperators() {
        return Collections.unmodifiableList(
                Arrays.asList(OperatorType.IS_AFTER, OperatorType.IS_BEFORE, OperatorType.CURRENT_MONTH, OperatorType.LAST_MONTH,
                        OperatorType.IS_ON_OR_BEFORE, OperatorType.IS_ON_OR_AFTER, OperatorType.CURRENT_WEEK, OperatorType.LAST_WEEK));
    }

}
