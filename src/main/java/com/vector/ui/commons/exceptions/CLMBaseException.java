package com.vector.ui.commons.exceptions;

import lombok.EqualsAndHashCode;
import lombok.Getter;

@Getter
@EqualsAndHashCode(callSuper = false)
public class CLMBaseException extends RuntimeException {

    private static final long serialVersionUID = -7671747362487626469L;

    public CLMBaseException(String message) {
        super(message);
    }

    public CLMBaseException(String message, Throwable throwable) {
        super(message, throwable);
    }

}
