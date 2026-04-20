package com.vector.ui.commons.module.field;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.regex.Pattern;

import com.vector.ui.commons.enums.FieldType.Name;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class EmailFieldConf extends ArrayFieldConf {

    private int maxLength = 320;
    private String userRegex;

    private String systemRegex = "^$|^[a-zA-Z0-9_+&-]+(?:\\.[a-zA-Z0-9_+&-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,7}$";

    public EmailFieldConf() {
        super(Name.EMAIL);
    }

    @Override
    public boolean isValid(Object value) {
        if (!super.isValid(value)) {
            return false;
        }

        if (isMultipleEntriesAllowed()) {
            return validateMultipleEntries(value);
        }

        return isValidEmail(value);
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
            if (!isValidEmail(val)) {
                return false;
            }
        }

        return true;
    }

    private boolean isValidEmail(Object value) {
        return (value.toString().length() <= (getMaxLength() != 0 ? getMaxLength() : 320)
                && Pattern.matches(getSystemRegex(), value.toString()));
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
