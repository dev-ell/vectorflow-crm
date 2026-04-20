package com.vector.ui.commons.module.field;

import java.util.Objects;

import com.vector.ui.commons.enums.FieldType.Name;
import com.vector.ui.commons.util.TransformerUtils;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class CheckboxFieldConf extends FieldConf {

    public CheckboxFieldConf() {
        super(Name.CHECKBOX);
    }

    @Override
    public boolean isValid(Object value) {
        return Objects.nonNull(TransformerUtils.toBoolean(value));
    }

    @Override
    public Object transformTo(Object value) {
        return TransformerUtils.toBoolean(value);
    }
}
