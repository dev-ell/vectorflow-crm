package com.vector.ui.commons.exceptions;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class MissingRolesException extends CLMBaseException {

    private static final long serialVersionUID = -2389785900588897633L;

    public MissingRolesException(String message) {
        super(message);
    }

    public MissingRolesException(String message, Throwable throwable) {
        super(message, throwable);
    }

}
