package com.vector.ui.commons.exceptions;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class MissingWorkflowException extends CLMBaseException {

    private static final long serialVersionUID = -2572707477486924620L;

    public MissingWorkflowException(String message) {
        super(message);
    }

    public MissingWorkflowException(String message, Throwable throwable) {
        super(message, throwable);
    }
}