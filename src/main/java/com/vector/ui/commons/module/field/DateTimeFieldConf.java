package com.vector.ui.commons.module.field;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;

import com.vector.ui.commons.enums.FieldType.Name;
import com.vector.ui.commons.util.TransformerUtils;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class DateTimeFieldConf extends ArrayFieldConf {

    public DateTimeFieldConf() {
        super(Name.DATE_TIME);
    }

    @Override
    public boolean isValid(Object value) {
        if (!super.isValid(value)) {
            return false;
        }

        if (isMultipleEntriesAllowed()) {
            return validateMultipleEntries(value);
        }

        return isValidDateTime(value);
    }

    @Override
    public Object transformTo(Object value) {
        if (isMultipleEntriesAllowed()) {
            return transformMultipleValues(value);
        }
        return TransformerUtils.toDate(value);
    }

    private boolean validateMultipleEntries(Object value) {
        for (Object val : castToList(value)) {
            if (!isValidDateTime(val)) {
                return false;
            }
        }

        return true;
    }

    private boolean isValidDateTime(Object value) {
        return Objects.nonNull(TransformerUtils.toDate(value));
    }

    private Object transformMultipleValues(Object value) {
        List<Object> obj = new ArrayList<>();
        for (Object val : castToList(value)) {
            Date date = TransformerUtils.toDate(val);
            if (Objects.nonNull(date)) {
                obj.add(date);
            }
        }
        return obj;
    }
}
