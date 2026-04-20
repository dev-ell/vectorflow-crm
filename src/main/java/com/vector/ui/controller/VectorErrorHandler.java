package com.vector.ui.controller;

import java.io.IOException;

import org.springframework.boot.webmvc.error.ErrorAttributes;
import org.springframework.boot.webmvc.error.ErrorController;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.ModelAndView;

import jakarta.servlet.RequestDispatcher;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;

@Controller
@Slf4j
public class VectorErrorHandler implements ErrorController {

    private final ErrorAttributes errorAttributes;

    public VectorErrorHandler(ErrorAttributes errorAttributes) {
        this.errorAttributes = errorAttributes;
    }

    @RequestMapping(value = "/error")
    @ExceptionHandler(Exception.class)
    public ModelAndView errorHtml(HttpServletRequest request, HttpServletResponse response) throws IOException {
        Object attribute = request.getAttribute(RequestDispatcher.ERROR_STATUS_CODE);
        return errorView(attribute);
    }

    public ModelAndView errorView(Object status) {
        try {
            Integer code = (Integer) status;
            if (code.equals(HttpStatus.NOT_FOUND.value())) {
                return new ModelAndView("/errorPages/error-404");
            }
            if (code.equals(HttpStatus.BAD_REQUEST.value())) {
                return new ModelAndView("/errorPages/error-400");
            }
        } catch (Exception e) {
            log.error("unable to parse code getting", e);
        }
        return new ModelAndView("/errorPages/error-500");
    }
}
