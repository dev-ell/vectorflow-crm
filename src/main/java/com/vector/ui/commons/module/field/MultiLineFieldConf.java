package com.vector.ui.commons.module.field;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import com.vector.ui.commons.enums.FieldType.Name;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class MultiLineFieldConf extends ArrayFieldConf {

    private int maxLength;

    public MultiLineFieldConf() {
        super(Name.MULTI_LINE);
    }

    @Override
    public boolean isValid(Object value) {
        if (!super.isValid(value)) {
            return false;
        }

        if (isMultipleEntriesAllowed()) {
            return validateMultipleEntries(value);
        }

        return isValidLength(value);
    }

    @Override
    public Object transformTo(Object value) {
        if (isMultipleEntriesAllowed()) {
            return transformMultipleValues(value);
        }
        return value;
    }

    private boolean validateMultipleEntries(Object value) {
        for (Object val : castToList(value)) {
            if (!isValidLength(val)) {
                return false;
            }
        }

        return true;
    }

    private boolean isValidLength(Object value) {
        return Objects.nonNull(value) && (value.toString().length() <= getMaxLength());
    }

    private Object transformMultipleValues(Object value) {
        List<Object> obj = new ArrayList<>();
        for (Object val : castToList(value)) {
            if (Objects.nonNull(val)) {
                obj.add(val);
            }
        }
        return obj;
    }
}
