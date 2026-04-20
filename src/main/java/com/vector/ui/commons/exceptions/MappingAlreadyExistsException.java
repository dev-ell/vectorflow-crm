package com.vector.ui.commons.exceptions;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class MappingAlreadyExistsException extends CLMBaseException {

    private static final long serialVersionUID = -7214064200150697305L;

    public MappingAlreadyExistsException(String message) {
        super(message);
    }

    public MappingAlreadyExistsException(String message, Throwable throwable) {
        super(message, throwable);
    }

}
