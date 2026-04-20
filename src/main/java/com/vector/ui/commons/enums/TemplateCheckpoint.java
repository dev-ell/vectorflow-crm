package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum TemplateCheckpoint {

    DEFINE("define"),
    ROLES("roles"),
    MODULES("modules"),
    PIPELINE("pipeline"),
    REPORTS("reports"),
    DASHBOARDS("dashboards");

    private final String value;

    private TemplateCheckpoint(String value) {
        this.value = value;
    }

    public static TemplateCheckpoint getNextCheckpoint(TemplateCheckpoint checkpoint) {
        int checkpointIndex = checkpoint.ordinal();
        TemplateCheckpoint[] values = TemplateCheckpoint.values();

        int next = checkpointIndex + 1;
        if (next >= values.length) {
            return null;
        }
        return values[next];
    }

    public static TemplateCheckpoint getPreviousCheckpoint(TemplateCheckpoint checkpoint) {
        int checkpointIndex = checkpoint.ordinal();
        TemplateCheckpoint[] values = TemplateCheckpoint.values();

        int previous = checkpointIndex - 1;
        if (previous < 0) {
            return null;
        }
        return values[previous];
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static TemplateCheckpoint of(String value) {
        for (TemplateCheckpoint type : TemplateCheckpoint.values()) {
            if (type.getValue().equals(value)) {
                return type;
            }
        }

        return null;
    }
}
