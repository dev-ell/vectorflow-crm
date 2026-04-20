package com.vector.ui.commons.module.field;

import java.util.Collection;
import java.util.List;
import java.util.Objects;

import com.vector.ui.commons.enums.FieldType.Name;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class MultiSelectFieldConf extends FieldConf {

    private List<String> defaultOptions;
    private List<String> listOfOptions;

    public MultiSelectFieldConf() {
        super(Name.MULTI_SELECT);
    }

    @Override
    public boolean isValid(Object value) {
        return Objects.nonNull(value) && (getListOfOptions().containsAll((Collection<?>) value));
    }

    @Override
    public Object transformTo(Object value) {
        return value;
    }
}
