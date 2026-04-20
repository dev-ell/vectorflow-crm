package com.vector.ui.commons.exceptions;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class ReverseMappingException extends CLMBaseException {

    private static final long serialVersionUID = -1554460140007083389L;

    public ReverseMappingException(String message) {
        super(message);
    }

    public ReverseMappingException(String message, Throwable throwable) {
        super(message, throwable);
    }
}
