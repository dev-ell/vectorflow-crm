package com.vector.ui.commons.module.field;

import java.util.List;
import java.util.Objects;

import com.vector.ui.commons.enums.FieldType.Name;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class PickListFieldConf extends FieldConf {

    private String defaultOption;
    private List<String> listOfOptions;

    public PickListFieldConf() {
        super(Name.PICK_LIST);
    }

    @Override
    public boolean isValid(Object value) {
        return Objects.nonNull(value) && (getListOfOptions().contains(value.toString()));
    }

    @Override
    public Object transformTo(Object value) {
        return value;
    }
}
