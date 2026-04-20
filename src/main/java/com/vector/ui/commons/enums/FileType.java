package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum FileType {

    // @formatter:off

    CSV("csv"),
    XLS("xls"),
    XLSX("xlsx");

    // @formatter:on

    private final String value;

    private FileType(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static FileType of(String value) {
        for (FileType type : FileType.values()) {
            if (type.getValue().equals(value)) {
                return type;
            }
        }

        return null;
    }
}
