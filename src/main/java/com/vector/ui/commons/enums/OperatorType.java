package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonValue;

public enum OperatorType {

    EQUALS("EQ"),
    DOES_NOT_EQUALS("NEQ"),
    IS_EMPTY("IE"),
    IS_NOT_EMPTY("NIE"),

    CONTAINS("CNS"),
    DOES_NOT_CONTAIN("NCNS"),
    STARTS_WITH("SW"),
    ENDS_WITH("EW"),

    GREATER_THAN("GT"),
    LESS_THAN("LT"),
    BETWEEN("BTW"),
    IS_NOT_BETWEEN("NBTW"),
    GREATER_THAN_EQUALS("GTE"),
    LESS_THAN_EQUALS("LTE"),

    IS_AFTER("IA"),
    IS_ON_OR_AFTER("IOA"),
    IS_ON_OR_BEFORE("IOB"),
    IS_BEFORE("IB"),
    CURRENT_WEEK("CW"),
    LAST_MONTH("LM"),
    CURRENT_MONTH("CM"),
    LAST_WEEK("LW"),

    EXISTS("EX"),
    NOT_EXISTS("NEX"),
    REGEX("RE");

    private final String value;

    private OperatorType(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    public static OperatorType findByValue(String value) {
        for (OperatorType opType : OperatorType.values()) {
            if (opType.getValue().equals(value)) {
                return opType;
            }
        }

        return null;
    }
}
