package com.vector.ui.commons.module.field;

import java.util.Arrays;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public abstract class ArrayFieldConf extends FieldConf {

    @JsonProperty("isMultipleEntriesAllowed")
    private boolean isMultipleEntriesAllowed;

    @JsonProperty("maxEntriesAllowed")
    private Long maxEntriesAllowed;

    protected ArrayFieldConf(String fieldType) {
        super(fieldType);
    }

    @Override
    @SuppressWarnings("unchecked")
    public boolean isValid(Object val) {
        if (val instanceof List) {
            List<Object> valList = (List<Object>) val;
            return isMultipleEntriesAllowed() && valList.size() <= getMaxEntriesAllowed();
        }

        return true;
    }

    @SuppressWarnings("unchecked")
    public List<Object> castToList(Object value) {
        if (value instanceof List) {
            return (List<Object>) value;
        }
        return (List<Object>) (List<?>) Arrays.asList(value.toString().split(","));
    }
}
