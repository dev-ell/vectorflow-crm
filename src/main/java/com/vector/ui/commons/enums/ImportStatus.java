package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum ImportStatus {
    COMPLETED("completed"), PROCESSING("processing"), ENQUEUED("enqueued"), FAILED("failed");

    private final String value;

    ImportStatus(String value) {
        this.value = value;
    }

    @Override
    public String toString() {
        return this.value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static ImportStatus of(String value) {
        for (ImportStatus status : ImportStatus.values()) {
            if (status.getValue().equals(value)) {
                return status;
            }
        }

        return null;
    }

}
