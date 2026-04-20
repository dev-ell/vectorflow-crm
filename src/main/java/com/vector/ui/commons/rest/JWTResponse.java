package com.vector.ui.commons.rest;

import java.io.Serializable;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonCreator.Mode;

import lombok.Getter;

@Getter
public class JWTResponse implements Serializable {

    /** The Constant serialVersionUID. */
    private static final long serialVersionUID = -8091879091924046844L;

    /** The token. */
    private final String token;

    @JsonCreator(mode = Mode.PROPERTIES)
    public JWTResponse(String token) {
        this.token = token;
    }
}
