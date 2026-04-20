package com.vector.ui.commons.exceptions;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class InvalidRequestException extends CLMBaseException {

    /** The Constant serialVersionUID. */
    private static final long serialVersionUID = -4265643737002567524L;

    /**
     * Instantiates a new invalid request exception.
     *
     * @param message the message
     */
    public InvalidRequestException(String message) {
        super(message);
    }

    public InvalidRequestException(String message, Throwable throwable) {
        super(message, throwable);
    }

}
