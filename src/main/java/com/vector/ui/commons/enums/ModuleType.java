package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum ModuleType {

    GENERIC(Name.GENERIC),
    USER(Name.USER),

    REPORTS(Name.REPORTS);

    private final String value;

    private ModuleType(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static ModuleType of(String value) {
        for (ModuleType type : ModuleType.values()) {
            if (type.getValue().equals(value)) {
                return type;
            }
        }

        return null;
    }

    public static class Name {
        public static final String GENERIC = "generic";

        public static final String REPORTS = "reports";
        public static final String USER = "user";
    }
}
