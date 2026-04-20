package com.vector.ui.commons.exceptions;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class InsufficientParametersException extends CLMBaseException {

    private static final long serialVersionUID = -3790108880525776119L;

    public InsufficientParametersException(String message) {
        super(message);
    }

    public InsufficientParametersException(String message, Throwable throwable) {
        super(message, throwable);
    }

}
